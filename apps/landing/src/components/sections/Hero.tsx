import { useEffect, useRef, useState } from "react";
import BackgroundPaths from "@/components/kokonutui/background-paths";
import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import { focusRing } from "@/lib/ui";

const INSTALL_CMD = "npm install @kerith/core";

type Kind = "domain" | "module" | "submodule";

const KIND: Record<Kind, { label: string; text: string; dot: string }> = {
  domain: { label: "domain", text: "text-violet", dot: "bg-violet" },
  module: { label: "module", text: "text-blue", dot: "bg-blue" },
  submodule: { label: "submodule", text: "text-green", dot: "bg-green" },
};

// Estructura ilustrativa: Domain → Module → SubModule inferida del filesystem
const TREE: { depth: number; name: string; kind: Kind }[] = [
  { depth: 0, name: "billing", kind: "domain" },
  { depth: 1, name: "invoices", kind: "module" },
  { depth: 2, name: "refunds", kind: "submodule" },
  { depth: 1, name: "payments", kind: "module" },
  { depth: 0, name: "users", kind: "domain" },
  { depth: 1, name: "auth", kind: "module" },
  { depth: 1, name: "profiles", kind: "module" },
];

const InstallCommand = () => {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeout.current) clearTimeout(timeout.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard no disponible: el usuario puede seleccionar el texto */
    }
  };

  return (
    <div className="flex h-40 flex-row items-center border border-graphite bg-obsidian font-mono text-body-sm">
      <span className="pl-16 text-fog" aria-hidden="true">$</span>
      <code className="px-12 text-mist">{INSTALL_CMD}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied to clipboard" : "Copy install command"}
        aria-live="polite"
        className={`h-full border-l border-graphite px-12 text-caption transition-colors duration-150 ease-mechanical hover:text-bone ${
          copied ? "text-green" : "text-fog"
        } ${focusRing}`}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
};

const StructurePanel = () => (
  <div
    className="w-full border border-graphite bg-obsidian"
    role="img"
    aria-label="Example: folder structure inferred as domains, modules and submodules, plus kerith check output with no violations"
  >
    <div className="flex h-36 items-center border-b border-graphite px-16 font-mono text-caption text-fog">
      src/
    </div>

    <ul className="flex flex-col py-8 font-mono text-body-sm">
      {TREE.map(({ depth, name, kind }) => (
        <li
          key={`${depth}-${name}`}
          className="flex flex-row items-center justify-between py-4 pr-16"
          style={{ paddingLeft: 16 + depth * 24 }}
        >
          <span className="flex flex-row items-center gap-8 text-mist">
            <span className={`size-8 ${KIND[kind].dot}`} aria-hidden="true" />
            {name}/
          </span>
          <span className={`text-caption ${KIND[kind].text}`}>{KIND[kind].label}</span>
        </li>
      ))}
    </ul>

    <div className="flex flex-col gap-4 border-t border-graphite bg-void p-16 font-mono text-caption">
      <p className="text-bone">
        <span className="text-fog">$ </span>kerith check
      </p>
      <p className="text-fog">[system] 2 domains, 4 modules, 1 submodule</p>
      <p className="text-green">[system] structure verified, 0 violations</p>
    </div>
  </div>
);

const Hero = () => {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-hero w-full flex-col overflow-hidden border-b border-graphite"
    >
      {/* Fondo: líneas animadas de Kokonut UI + grano */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
      />
      <BackgroundPaths
        className="absolute inset-0 -z-10 min-h-0 bg-transparent text-orange dark:bg-transparent dark:text-orange"
        count={32}
        spread={0.9}
        angle={-8}
        speed={0.7}
        interactive
      >
        {null}
      </BackgroundPaths>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-30"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-48 px-24 py-64 sm:gap-64 lg:grid-cols-2 lg:py-80">
        {/* Texto */}
        <div className="flex flex-col items-start gap-24">
          <h1
            id="hero-title"
            className="text-heading leading-heading tracking-heading font-semibold text-paper md:text-heading-lg md:leading-heading-lg md:tracking-heading-lg"
          >
            <MarkerText as="span">
              Express with{" "}
              <Mark type="underline" color="var(--color-orange)">
                architecture
              </Mark>{" "}
              built in.
            </MarkerText>
          </h1>

          <p className="max-w-xl text-body-lg leading-body-lg tracking-body-lg text-fog">
            Kerith turns your folder layout into domains, modules and submodules,
            audits them with <code className="text-mist">kerith check</code>, and
            adds no runtime overhead after boot.
          </p>

          <div className="flex flex-row flex-wrap items-center gap-16 pt-8">
            <a
              href="/docs/overview"
              className={`inline-flex h-40 items-center bg-orange bg-grain px-20 text-body-sm text-paper transition-[filter] duration-150 ease-mechanical hover:brightness-110 ${focusRing}`}
            >
              Get started
            </a>
            <InstallCommand />
          </div>
        </div>

        {/* Visual */}
        <StructurePanel />
      </div>
    </section>
  );
};

export default Hero;