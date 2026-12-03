import { useState } from "react";
import Logo from "@/components/layout/Logo";
import { focusRing } from "@/lib/ui";

const VERSION = "v1.3.1"; // sincronizado con apps/docs

const NAV = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "CLI", href: "#cli" },
  { label: "Docs", href: "/docs" },
];

const GITHUB_URL = "https://github.com/kerithjs/kerith";

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="size-20" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex flex-col w-full h-auto border-b border-graphite bg-void/85 backdrop-blur">
      <section className="mx-auto flex flex-row w-full max-w-7xl h-(--header-height) items-center justify-between px-24">
        {/* Marca */}
        <a
          href="/"
          className={`flex flex-row items-center gap-12 text-paper ${focusRing}`}
          aria-label="KerithJS, inicio"
        >
          <Logo />
          <span className="text-body font-semibold tracking-tight">Kerith</span>
          <span className="hidden sm:inline-flex h-24 items-center border border-graphite px-8 font-mono text-caption text-orange">
            {VERSION}
          </span>
        </a>

        {/* Navegación (desktop) */}
        <nav aria-label="Principal" className="hidden md:flex flex-row items-center gap-32">
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={`text-body-sm tracking-body-sm text-fog transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Acciones */}
        <div className="flex flex-row items-center gap-16">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Kerith en GitHub"
            className={`hidden md:inline-flex text-fog transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
          >
            <GitHubIcon />
          </a>

          <a
            href="/docs/overview"
            className={`hidden md:inline-flex h-36 items-center bg-orange bg-grain px-16 text-body-sm text-paper transition-[filter] duration-150 ease-mechanical hover:brightness-110 ${focusRing}`}
          >
            Get started
          </a>

          {/* Toggle (mobile) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className={`md:hidden inline-flex size-36 items-center justify-center border border-graphite text-mist ${focusRing}`}
          >
            <svg viewBox="0 0 20 20" className="size-20" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M4 4 16 16M16 4 4 16" />
              ) : (
                <path d="M3 6h14M3 14h14" />
              )}
            </svg>
          </button>
        </div>
      </section>

      {/* Menú (mobile) */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Principal móvil"
          className="md:hidden flex flex-col border-t border-graphite bg-obsidian px-24 py-8"
        >
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`py-12 text-body text-mist border-b border-graphite last:border-b-0 ${focusRing}`}
            >
              {label}
            </a>
          ))}
          <div className="flex flex-row items-center justify-between py-16">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-8 text-body-sm text-fog ${focusRing}`}
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href="/docs/overview"
              className={`inline-flex h-36 items-center bg-orange bg-grain px-16 text-body-sm text-paper ${focusRing}`}
            >
              Get started
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;