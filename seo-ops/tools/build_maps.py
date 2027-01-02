"""Builds seo-ops/pages.csv and seo-ops/keywords.csv from the crawl, Search Console and the saved volume files.
Run seo-ops/tools/crawl.py first. Inputs in seo-ops/data/ stay out of git (the repository is public)."""
import csv, glob, json, re, collections, pathlib
R = pathlib.Path(__file__).resolve().parents[2]; O = R / "seo-ops"
P = json.load(open(O / "data/crawl.json"))["pages"]
QP = json.load(open(O / "data/qp.json"))
MAN = {
"/": "software house in islamabad and rawalpindi", "/about/": "about devsynx", "/team/": "devsynx team", "/contact/": "contact devsynx",
"/services/": "software development services in pakistan", "/clients/": "software development case studies", "/portfolio/": "software company portfolio",
"/locations/": "devsynx locations", "/careers/": "devsynx careers", "/blog/": "software development blog", "/tools/": "software cost calculators",
"/ai-automation-agency/": "ai automation agency in pakistan", "/ai-automation-agency-uk/": "ai automation agency uk",
"/ai-chatbot-development-company/": "ai chatbot development company", "/ai-development-company/": "ai development company",
"/ai-seo-agency/": "ai seo agency", "/services/seo-services/": "technical seo services", "/seo-services-pakistan/": "seo services in pakistan",
"/seo-services-uk/": "seo services uk", "/local-seo-dubai/": "local seo dubai", "/seo-agency-dubai/": "seo agency dubai",
"/services/ai-automation/": "ai automation services", "/services/voice-ai-bots/": "ai voice agent development", "/services/process-automation/": "rpa services",
"/services/nlp-text-mining/": "nlp services", "/services/predictive-analytics/": "predictive analytics services",
"/services/api-development-integration/": "api integration services", "/services/cloud-migration/": "cloud migration services",
"/services/cloud-security-compliance/": "cloud security services", "/services/custom-web-development/": "web development company",
"/services/cybersecurity-auditing/": "web application security testing", "/services/devops-cicd/": "ci cd consulting",
"/services/ecommerce-solutions/": "ecommerce website development", "/services/legacy-system-modernization/": "legacy software modernization services",
"/services/microservices-architecture/": "microservices development", "/services/mobile-app-development/": "mobile app development services",
"/services/progressive-web-apps/": "pwa development services", "/services/quality-assurance-testing/": "software testing services",
"/services/saas-product-development/": "saas development company", "/services/serverless-computing/": "serverless development services",
"/services/ui-ux-design/": "ui ux design services", "/custom-software-development-company/": "custom software development company",
"/custom-crm-development/": "custom crm development", "/erp-development-company/": "erp development company",
"/mvp-development-company/": "mvp development company", "/offshore-software-development/": "offshore software development",
"/hire-dedicated-developers/": "hire dedicated developers", "/flutter-app-development-company/": "flutter app development company",
"/shopify-development-agency/": "shopify development agency", "/ecommerce-website-development-dubai/": "ecommerce website development dubai",
"/edtech-software-development/": "edtech software development", "/field-service-app-development/": "field service app development",
"/fintech-software-development/": "fintech software development", "/healthcare-software-development/": "healthcare software development",
"/real-estate-software-development/": "real estate software development",
"/tools/website-cost-calculator/": "website cost calculator", "/tools/app-development-cost-calculator/": "app development cost calculator",
"/it-company-sharjah/": "it companies in sharjah", "/software-development-company-dubai/": "software development company in dubai",
"/software-house-pakistan/": "software house in pakistan", "/app-development-company-pakistan/": "mobile app development company in pakistan",
"/web-development-lahore/": "website development company in lahore",
"/web-development-company-uk/": "web development company uk", "/app-development-company-uk/": "app development company uk", "/app-development-ireland/": "app development ireland",
"/web-development-company-canada/": "web development company canada", "/web-development-dublin/": "web development dublin", "/web-development-manchester/": "web development manchester",
"/web-design-edinburgh/": "web design edinburgh",
"/usa/": "software outsourcing company for us businesses", "/uk/": "software development company uk", "/uae/": "software development company uae",
"/canada/": "software development company canada", "/australia/": "software development company australia", "/germany/": "software development company germany",
"/europe/": "software outsourcing company europe", "/middle-east/": "software development company middle east", "/global/": "global software development company",
"/solutions/": "devsynx solutions", "/solutions/ai-automation-services/": "ai automation solutions for business",
"/solutions/software-application-development/": "software application development", "/solutions/web-development-company-services/": "web development company services",
"/portfolio/web-applications/": "web application portfolio", "/portfolio/mobile-applications/": "mobile app portfolio", "/portfolio/software/": "software portfolio",
"/portfolio/ui-ux/": "ui ux portfolio", "/portfolio/digital-marketing/": "digital marketing portfolio", "/portfolio/seo-results/": "seo results portfolio",
"/blog/ai-calling-agents-for-business/": "ai calling agents for business", "/blog/ai-chatbot-vs-ai-voice-agent/": "ai chatbot vs ai voice agent",
"/blog/app-development-cost-in-pakistan/": "app development cost in pakistan", "/blog/business-process-automation-guide/": "business process automation examples",
"/blog/how-ai-agents-automate-business-operations/": "ai agents for business operations", "/blog/how-much-does-software-development-cost/": "software development cost",
"/blog/mobile-app-development-cost/": "mobile app development pricing", "/blog/nextjs-seo-optimization-guide/": "next js seo",
"/blog/website-price-in-pakistan/": "website price in pakistan", "/blog/why-outsource-software-development-to-pakistan/": "outsource software development to pakistan",
"/blog/how-to-manage-an-offshore-development-team/": "managing offshore development teams", "/blog/offshore-vs-nearshore-vs-onshore-software-development/": "offshore vs nearshore vs onshore",
"/blog/shopify-custom-app-vs-app-store-app/": "shopify custom app",
}
PK = "islamabad rawalpindi lahore karachi multan faisalabad sialkot gujranwala gujrat peshawar hyderabad sargodha bahawalpur abbottabad pakistan".split()
PAT = [("software-house-", "software house in {}"), ("seo-services-", "seo services in {}"), ("web-development-company-", "web development company {}"),
 ("web-development-", "web development company in {}"), ("digital-marketing-agency-", "digital marketing agency in {}"),
 ("app-development-company-", "app development company {}"), ("seo-agency-", "seo agency {}"), ("seo-company-", "seo company in {}"),
 ("it-company-", "it company in {}"), ("software-development-company-", "software development company {}"), ("web-design-company-", "web design company {}")]
def main_kw(u):
    if u in MAN: return MAN[u]
    s = u.strip("/").split("/")[-1]
    if u.startswith("/clients/"): return s.replace("-", " ") + " case study"
    for a, b in PAT:
        if s.startswith(a): return b.format(s[len(a):].replace("-", " "))
    return s.replace("-", " ")
SEC = {
"/": ["software house near me", "software company in pakistan", "software development company in pakistan", "it company in rawalpindi", "custom software development pakistan"],
"/ai-automation-agency/": ["ai automation agency", "ai automation services pakistan", "ai automation company in pakistan", "whatsapp automation pakistan", "business automation services pakistan"],
"/seo-services-pakistan/": ["seo company in pakistan", "best seo company in pakistan", "seo expert in pakistan", "seo packages in pakistan", "seo agency in pakistan"],
"/services/seo-services/": ["seo audit services", "ecommerce seo services", "seo agency for software development companies", "monthly seo services"],
"/software-development-company-dubai/": ["software development company dubai", "software companies in dubai", "custom software development dubai", "it company in dubai"],
"/custom-software-development-company/": ["custom software development services", "bespoke software development company", "custom software developers"],
}
SKIP = {"/careers/business-developer/", "/careers/social-media-intern/", "/erp/", "/portfolio/mobile-apps/"}
main = {u: main_kw(u) for u in P if u not in SKIP}
dup = [k for k, n in collections.Counter(main.values()).items() if n > 1]
assert not dup, dup
def market(u):
    s = u.lower()
    for m, w in {"PK": PK, "AE": ["dubai", "sharjah", "abu-dhabi", "uae"], "QA": ["doha", "qatar"], "KW": ["kuwait"], "OM": ["oman"], "BH": ["bahrain"], "SA": ["riyadh", "jeddah", "saudi"],
      "UK": "london manchester birmingham leeds bristol leicester liverpool glasgow edinburgh cardiff belfast sheffield newcastle nottingham southampton uk".split(), "IE": ["dublin", "ireland"],
      "CA": ["toronto", "calgary", "canada"], "AU": ["sydney", "melbourne", "australia"]}.items():
        if any(re.search(r"(^|[/-])" + x + r"([/-]|$)", s) for x in w): return m
    return "US" if re.search("usa|chicago|new-york|dallas|houston|austin|miami|los-angeles|san-francisco", s) else ""
V = collections.defaultdict(dict)
for f in sorted(glob.glob(str(R / "seo-research/keyword-volumes-*.csv"))):
    for r in csv.DictReader(open(f)):
        k = (r.get("keyword") or "").lower().strip()
        V[k][(r.get("market") or r.get("country") or "").upper()] = (r.get("monthly_searches") or r.get("volume") or "", r.get("keyword_difficulty") or r.get("kd") or "", r.get("intent") or "")
def vol(k, m):
    d = V.get(k, {}); x = d.get(m) or (d.get("GLOBAL") if not m else None)
    if x: return x + (m or "GLOBAL",)
    if not m and d:
        kk = next((c for c in ("US", "PK", "AE", "UK") if c in d), next(iter(d))); return d[kk] + (kk,)
    return ("", "", "", "")
by = collections.defaultdict(list); pos = {}
for r in QP:
    q, u = r["keys"][0].lower(), r["keys"][1].replace("https://devsynx.com", "") or "/"
    by[u].append((r["impressions"], q)); pos[(q, u)] = r["position"]
mains = set(main.values()); used = {q for v in SEC.values() for q in v}; rows = []
BRAND = re.compile(r"dev ?s[yi]n|dev cy|devsy|dev yes|devon|devsync|dexsyn|dwsinx|devshine|devsynth|dev syn|digbeth|factor(y|ies)$")
CITY = set(" ".join(u.strip("/").replace("-", " ") for u, p in P.items() if p["type"] == "location").split()) - set("software house seo services web development company digital marketing agency app it design in".split())
def ok(q, u):
    if q in mains or q in used or BRAND.search(q) or len(q) < 6: return False
    c = set(q.split()) & CITY
    return not c or c <= set(re.split("[/-]", u))
def intent(q, u, given):
    g = given.lower().strip()
    if g in ("commercial", "transactional", "informational", "navigational"): return g
    if "devsynx" in q or u.startswith("/clients/"): return "navigational"
    return "informational" if u.startswith("/blog/") else "commercial"
def target(p, u):
    if p == "": return "top 20"
    return "top 3" if p <= 8 else "top 5" if p <= 20 else "top 10" if p <= 40 else "top 20"
VAR = [("software house in {}", ["best software house in {}", "software company in {}", "software houses in {}"]),
 ("seo services in {}", ["seo company in {}", "seo expert in {}", "seo agency in {}"]), ("seo agency {}", ["seo services {}", "seo company {}", "local seo {}"]),
 ("seo company in {}", ["seo agency in {}", "seo services in {}", "local seo in {}"]), ("web development company in {}", ["website development in {}", "web design company in {}", "ecommerce website development in {}"]),
 ("web development company {}", ["web developers {}", "website development {}", "web app development {}"]), ("web design company {}", ["web designers {}", "website design {}", "web development {}"]),
 ("digital marketing agency in {}", ["digital marketing services in {}", "social media marketing agency in {}", "google ads agency in {}"]),
 ("app development company {}", ["app developers {}", "mobile app development {}", "ios app development {}"]), ("it company in {}", ["software company in {}", "web development company in {}", "it services in {}"]),
 ("software development company {}", ["software developers {}", "custom software development {}", "bespoke software {}"])]
GEN = ["{} services", "{} pricing", "{} cost", "best {}", "{} for small business", "{} company", "{} for startups", "affordable {}"]
def extra(k, u):
    for a, b in VAR:
        m = re.fullmatch(a.replace("{}", "(.+)"), k)
        if m: return [x.format(m[1]) for x in b] + ["best " + k, "affordable " + k, "top " + k]
    if u.startswith("/blog/"): return [k + " guide", k + " checklist", k + " explained", k + " examples", k + " tips", k + " faq"]
    return [g.format(k) for g in GEN if not (g.startswith("{} services") and k.endswith("services"))]
for u in sorted(main, key=lambda x: -sum(i for i, _ in by[x])):
    m = market(u); k = main[u]; v = vol(k, m); p = pos.get((k, u), "")
    rows.append([k, u, "main", v[0], v[1], v[3], intent(k, u, v[2]), round(p, 1) if p != "" else "", target(p, u), "search console" if p != "" else ("volume file" if v[0] else "")])
    if P[u]["type"] in ("case study", "other") or u in ("/locations/", "/blog/"): continue
    n = 0
    for q in SEC.get(u, []):
        v = vol(q, m); p = pos.get((q, u), ""); n += 1
        rows.append([q, u, "secondary", v[0], v[1], v[3], intent(q, u, v[2]), round(p, 1) if p != "" else "", target(p, u), "search console" if p != "" else "volume file" if v[0] else "suggested, no data yet"])
    for imp, q in sorted(by[u], reverse=True):
        if n >= 8: break
        if not ok(q, u): continue
        v = vol(q, m); p = pos[(q, u)]; used.add(q); n += 1
        rows.append([q, u, "secondary", v[0], v[1], v[3], intent(q, u, v[2]), round(p, 1), target(p, u), "search console"])
    for q in extra(k, u):
        if n >= 3: break
        if not ok(q, u): continue
        v = vol(q, m); used.add(q); n += 1
        rows.append([q, u, "secondary", v[0], v[1], v[3], intent(q, u, v[2]), "", "top 20", "volume file" if v[0] else "suggested, no data yet"])
with open(O / "keywords.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow("keyword,assigned_url,role,monthly_volume,difficulty,volume_market,intent,current_position,target_position,source".split(",")); w.writerows([[str(c).replace("—", "") for c in r] for r in rows])
with open(O / "pages.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow("url,page_type,main_keyword,word_count,unique_word_count,shared_text_percent,indexable,canonical,in_sitemap,internal_links_in,body_links_in,internal_links_out,last_seo_edit_date,status_code".split(","))
    for u in sorted(P):
        p = P[u]; w.writerow([u, p["type"], main.get(u, ""), p["words"], p["unique_words"], round(100 * (p["shared"] or 0)), "no" if "noindex" in (p["robots"] or "") else "yes",
          (p["canonical"] or "").replace("https://devsynx.com", ""), "yes" if p["in_sitemap"] else "no", p["in_links"], p["in_body"], len(p["out"]) if isinstance(p["out"], list) else p["out"], (p["lastmod"] or "")[:10], p["status"]])
sec = collections.Counter(r[1] for r in rows if r[2] == "secondary")
print(len(P), "pages", len(rows), "keywords; secondary min/max", min(sec.values()), max(sec.values()), "main with volume", sum(1 for r in rows if r[2] == "main" and r[3]))
