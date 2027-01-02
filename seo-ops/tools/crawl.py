#!/usr/bin/env python3
"""Static SEO crawl of the exported site (frontend/out).

Usage: python3 seo-ops/tools/crawl.py [--live]
Writes seo-ops/data/crawl.json (not committed) and prints a summary.
--live also requests every sitemap URL on https://devsynx.com for its status code.
"""
import collections, concurrent.futures, html, json, pathlib, re, subprocess, sys
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "frontend" / "out"
SITE = "https://devsynx.com"
SKIP = {"script", "style", "noscript", "svg", "template"}
VOID = {"img", "br", "hr", "input", "meta", "link", "source", "area", "col", "embed", "track", "wbr"}
GENERIC = {"click here", "read more", "learn more", "here", "more", "view", "view more", "details", "this page"}


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.links, self.imgs, self.heads, self.ld = [], [], [], [], []
        self.title = self.desc = self.canon = self.robots = ""
        self.text, self.a, self.h, self.ldbuf, self.in_title = [], None, None, None, False
        self.scripts, self.forms = [], 0

    def region(self):
        for t in self.stack:
            if t in ("header", "footer", "nav", "main"):
                return t
        return "body"

    def handle_starttag(self, tag, at):
        at = dict(at)
        if tag == "img":
            self.imgs.append({k: at.get(k) for k in ("src", "alt", "width", "height", "loading")} | {"fill": "position:absolute" in (at.get("style") or "")})
        elif tag == "meta" and at.get("name") == "description":
            self.desc = at.get("content", "")
        elif tag == "meta" and at.get("name") == "robots":
            self.robots = at.get("content", "")
        elif tag == "link" and at.get("rel") == "canonical":
            self.canon = at.get("href", "")
        elif tag == "form":
            self.forms += 1
        if tag in VOID:
            return
        if tag == "a" and at.get("href"):
            self.a = [at["href"], self.region(), "", at.get("aria-label", "")]
        elif re.fullmatch("h[1-6]", tag):
            self.h = [int(tag[1]), ""]
        elif tag == "title" and "svg" not in self.stack:
            self.in_title = True
        elif tag == "script":
            if at.get("type") == "application/ld+json":
                self.ldbuf = ""
            elif at.get("src"):
                self.scripts.append(at["src"])
        self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag == "a" and self.a:
            self.links.append(self.a); self.a = None
        elif self.h and tag == f"h{self.h[0]}":
            self.heads.append([self.h[0], " ".join(self.h[1].split())]); self.h = None
        elif tag == "title":
            self.in_title = False
        elif tag == "script" and self.ldbuf is not None:
            self.ld.append(self.ldbuf); self.ldbuf = None
        if tag in self.stack:
            while self.stack and self.stack.pop() != tag:
                pass

    def handle_data(self, d):
        if self.ldbuf is not None:
            self.ldbuf += d; return
        if self.in_title:
            self.title += d; return
        if any(t in SKIP for t in self.stack):
            return
        if self.a: self.a[2] += d
        if self.h: self.h[1] += d + " "
        if "main" in self.stack and d.strip():
            self.text.append(d.strip())


def words(t):
    return re.findall(r"[a-z0-9']+", t.lower())


def types(o, acc):
    if isinstance(o, dict):
        t = o.get("@type")
        for x in (t if isinstance(t, list) else [t]):
            if x: acc.add(x)
        for v in o.values(): types(v, acc)
    elif isinstance(o, list):
        for v in o: types(v, acc)
    return acc


def group(u):
    p = u.strip("/")
    seg = p.split("/")[0]
    if "/" in p and seg in ("blog", "clients", "services", "portfolio", "tools", "solutions", "careers", "locations"):
        return seg
    for pre in ("software-house", "seo-services", "seo-agency", "seo-company", "app-development", "software-development-company",
                "web-design", "web-development", "digital-marketing-agency", "it-company", "ai-"):
        if p.startswith(pre): return pre.rstrip("-")
    if p.endswith("-software-development"): return "industry"
    return "other"


def ptype(u):
    p = u.strip("/"); g = group(u)
    if not p: return "home"
    if p in ("blog",): return "blog"
    if g == "blog": return "blog"
    if g == "clients" or p in ("clients",) or p.startswith("portfolio"): return "case study"
    if p.startswith("tools"): return "tool"
    if g == "industry": return "industry"
    if "privacy" in p or "terms" in p: return "legal"
    if p in ("about", "team", "contact", "locations", "services", "solutions") or p.startswith("careers"): return "other"
    if g in ("services", "solutions"): return "service"
    if g in ("software-house", "seo-services", "seo-agency", "seo-company", "app-development", "software-development-company",
             "web-design", "web-development", "digital-marketing-agency", "it-company") or p in ("usa", "uk", "uae", "canada", "australia", "germany", "europe", "middle-east", "global"):
        return "location"
    return "service"


def main():
    sm = re.findall(r"<loc>(.*?)</loc>\s*<lastmod>(.*?)</lastmod>", (OUT / "sitemap.xml").read_text())
    sitemap = {html.unescape(a)[len(SITE):]: b[:10] for a, b in sm}
    pages = {}
    for f in sorted(OUT.rglob("*.html")):
        rel = f.relative_to(OUT).as_posix()
        if rel.endswith("index.html"): u = "/" + rel[:-10]
        else: u = "/" + rel
        if u in ("/404.html", "/404/", "/_not-found/"): continue
        p = Page(); p.feed(f.read_text(errors="replace"))
        bad, ty = 0, set()
        for b in p.ld:
            try: types(json.loads(b), ty)
            except ValueError: bad += 1
        txt = " ".join(p.text)
        pages[u] = dict(url=u, title=p.title.strip(), desc=p.desc, canonical=p.canon, robots=p.robots, heads=p.heads, schema=sorted(ty),
                        bad_ld=bad, links=p.links, imgs=p.imgs, text=txt, words=len(words(txt)), type=ptype(u), group=group(u),
                        lastmod=sitemap.get(u, ""), in_sitemap=u in sitemap, forms=p.forms, html_kb=round(f.stat().st_size / 1024),
                        js_kb=round(sum((OUT / s.split("?")[0].lstrip("/")).stat().st_size for s in set(p.scripts) if s.startswith("/") and (OUT / s.split("?")[0].lstrip("/")).exists()) / 1024))
    # links
    ins, ins_body, broken = collections.defaultdict(set), collections.defaultdict(set), collections.defaultdict(set)
    noslash, generic = collections.Counter(), collections.defaultdict(list)
    for u, p in pages.items():
        outset = set()
        for href, region, text, aria in p["links"]:
            full = urlsplit(urljoin(SITE + u, href))
            if full.netloc not in ("devsynx.com", "www.devsynx.com") or full.scheme not in ("http", "https"): continue
            t = full.path or "/"
            if t not in pages:
                if t + "/" in pages: noslash[t] += 1; t += "/"
                elif (OUT / t.lstrip("/")).is_file(): continue
                else: broken[t].add(u); continue
            if t == u: continue
            outset.add(t); ins[t].add(u)
            if region in ("main", "body"):
                ins_body[t].add(u)
                lab = " ".join((text or aria).lower().split()).strip(" →>")
                if lab in GENERIC: generic[u].append([lab, t])
        p["out"] = len(outset)
    # shared text inside each group (share of a page's 5-word runs also found on a sibling)
    sh = {u: set(zip(*[words(p["text"])[i:] for i in range(5)])) for u, p in pages.items()}
    groups = collections.defaultdict(list)
    for u, p in pages.items(): groups[p["group"]].append(u)
    for g, us in groups.items():
        cnt = collections.Counter(x for u in us for x in sh[u])
        for u in us:
            n = len(sh[u]) or 1
            shared = sum(1 for x in sh[u] if cnt[x] > 1)
            best = max(((len(sh[u] & sh[v]) / n, v) for v in us if v != u), default=(0, ""))
            pages[u].update(shared=round(shared / n, 2), max_sib=round(best[0], 2), max_sib_url=best[1], unique_words=round(pages[u]["words"] * (1 - shared / n)))
    for u, p in pages.items():
        p["in_links"], p["in_body"] = len(ins[u]), len(ins_body[u])
        p["status"] = ""
    if "--live" in sys.argv:
        def st(u):
            r = subprocess.run(["curl", "-s", "-o", "/dev/null", "-m", "30", "-w", "%{http_code} %{redirect_url}", SITE + u], capture_output=True, text=True)
            return u, r.stdout.strip()
        with concurrent.futures.ThreadPoolExecutor(6) as ex:
            for u, s in ex.map(st, list(pages)): pages[u]["status"] = s
    data = dict(pages=pages, broken={k: sorted(v) for k, v in broken.items()}, noslash=noslash, generic=generic, sitemap=sitemap,
                sitemap_missing_page=[u for u in sitemap if u not in pages])
    d = ROOT / "seo-ops" / "data"; d.mkdir(parents=True, exist_ok=True)
    (d / "crawl.json").write_text(json.dumps(data))
    print("pages", len(pages), "sitemap", len(sitemap), "broken", len(broken))


if __name__ == "__main__":
    main()
