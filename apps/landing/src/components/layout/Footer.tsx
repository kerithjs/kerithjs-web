import Logo from "@/components/layout/Logo";
import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import { focusRing } from "@/lib/ui";

const GITHUB_URL = "https://github.com/kerithjs/kerith";

const FOOTER_NAV = [
  {
    title: "Getting started",
    links: [
      { label: "Overview", href: "/docs/overview" },
      { label: "Installation", href: "/docs/installation-requirements" },
      { label: "Usage examples", href: "/docs/usage-examples" },
    ],
  },
  {
    title: "Reference",
    links: [
      { label: "Module identifiers", href: "/docs/module-identifiers" },
      { label: "Bootstrap cycle", href: "/docs/bootstrap-cycle" },
      { label: "Registry", href: "/docs/registry" },
      { label: "NITS identity", href: "/docs/nits" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "CLI reference", href: "/docs/cli" },
      { label: "Configuration", href: "/docs/configuration" },
      { label: "Errors", href: "/docs/errors" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-graphite bg-carbon">
      <div className="mx-auto w-full max-w-7xl px-24">
        {/* Cierre de la landing */}
        <div className="flex flex-col gap-24 border-b border-graphite py-64 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-16">
            <p className="font-mono text-caption uppercase tracking-wider text-orange">
              Ready when you are
            </p>
            <h2 className="text-heading-sm leading-heading-sm tracking-heading-sm font-semibold text-paper md:text-heading md:leading-heading md:tracking-heading">
              <MarkerText as="span">
                Make your architecture{" "}
                <Mark type="underline" color="var(--color-orange)">
                  explicit
                </Mark>
                .
              </MarkerText>
            </h2>
            <p className="text-body-sm leading-body-sm tracking-body-sm text-fog">
              Install the package, declare your modules and run your first
              structure check in minutes.
            </p>
          </div>
          <a
            href="/docs/overview"
            className={`inline-flex h-40 shrink-0 items-center justify-center bg-orange bg-grain px-20 text-body-sm text-paper transition-[filter] duration-150 ease-mechanical hover:brightness-110 ${focusRing}`}
          >
            Get started <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Marca + navegación */}
        <div className="grid grid-cols-2 gap-48 py-64 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="col-span-2 flex flex-col items-start gap-16 md:col-span-1">
            <a
              href="/"
              className={`flex flex-row items-center gap-12 text-paper ${focusRing}`}
              aria-label="KerithJS, inicio"
            >
              <Logo />
              <span className="text-body font-semibold tracking-tight">Kerith</span>
            </a>
            <p className="max-w-xs text-body-sm leading-body-sm tracking-body-sm text-fog">
              Express with architecture built in.
            </p>
            <p className="font-mono text-caption text-fog">
              ESM · TypeScript · Node.js ≥ 20.6.0
            </p>
          </div>

          {FOOTER_NAV.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="flex flex-col items-start gap-12">
              <h3 className="font-mono text-caption uppercase tracking-wider text-bone">
                {title}
              </h3>
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className={`text-body-sm leading-body-sm text-fog transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
                >
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        {/* Fila legal */}
        <div className="flex flex-col items-start justify-between gap-16 border-t border-graphite py-24 sm:flex-row sm:items-center">
          <p className="font-mono text-caption text-fog">
            © {new Date().getFullYear()} KerithJS · MIT License
          </p>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={`font-mono text-caption text-fog transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
