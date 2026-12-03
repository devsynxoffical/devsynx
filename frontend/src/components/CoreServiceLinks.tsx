import Link from "next/link";

// The five money pages from the keyword-to-URL map, each linked with its primary keyword.
export const CORE_SERVICE_LINKS = [
  { href: "/custom-software-development-company/", label: "Custom software development company" },
  { href: "/services/custom-web-development/", label: "Web development company" },
  { href: "/services/mobile-app-development/", label: "Mobile app development company" },
  { href: "/ai-development-company/", label: "AI development company" },
  { href: "/services/ai-automation/", label: "AI automation services" },
];

export const CORE_SERVICE_PATHS = new Set([
  ...CORE_SERVICE_LINKS.map((l) => l.href),
  "/ai-automation-agency/",
]);

export function CoreServiceLinks({ currentPath }: { currentPath: string }) {
  const links = CORE_SERVICE_LINKS.filter((l) => l.href !== currentPath);
  return (
    <nav aria-label="Core services" className="container" style={{ padding: "24px 20px", textAlign: "center", fontSize: "0.95rem", lineHeight: 1.9 }}>
      <strong>Core services: </strong>
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 ? " · " : ""}
          <Link href={l.href} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{l.label}</Link>
        </span>
      ))}
    </nav>
  );
}
