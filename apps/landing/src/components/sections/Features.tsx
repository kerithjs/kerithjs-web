import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import { focusRing } from "@/lib/ui";

type Feature = {
  index: string;
  tag: string;
  title: string;
  description: string;
  code: string;
};

// Basado en las "Key Features" de apps/docs/src/content/overview.md
const FEATURES: Feature[] = [
  {
    index: "01",
    tag: "Module()",
    title: "Explicit modules",
    description:
      "Every module declares its imports and exports in one place. Boundaries live in code, not in a document that goes stale.",
    code: "Module('auth', { imports, exports })",
  },
  {
    index: "02",
    tag: "createApp()",
    title: "Validated at boot",
    description:
      "Module resolution, dependency checks and cycle detection run at startup, so structural errors surface before production.",
    code: "await createApp(app, options?)",
  },
  {
    index: "03",
    tag: "Controller()",
    title: "Routes, wired for you",
    description:
      "Controllers are discovered and mounted on Express automatically, including prefix and middleware handling.",
    code: "Controller('/auth')",
  },
  {
    index: "04",
    tag: "alias",
    title: "Aliases that resolve",
    description:
      "Cross-module imports use clean @modules/<name> paths generated from your folder structure.",
    code: "@modules/users",
  },
  {
    index: "05",
    tag: "registry",
    title: "A registry you can query",
    description:
      "Inspect modules, services, repositories and schemas at runtime through a single, queryable API.",
    code: "registry.getModule('users')",
  },
  {
    index: "06",
    tag: "NITS",
    title: "Identity that survives moves",
    description:
      "Stable module IDs are reconciled across renames and file moves using .kerith/registry.json.",
    code: "nd_a1b2c3",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="w-full scroll-mt-header bg-void"
    >
      <div className="mx-auto w-full max-w-7xl px-24 py-128">
        <div className="flex max-w-3xl flex-col gap-24">
          <p className="flex items-center gap-12 font-mono text-caption uppercase tracking-wider text-fog">
            <span className="size-8 bg-orange" aria-hidden="true" />
            01 / Features
          </p>
          <h2
            id="features-title"
            className="text-heading-sm leading-heading-sm tracking-heading-sm font-semibold text-paper md:text-heading md:leading-heading md:tracking-heading"
          >
            Structure as a first-class citizen.
          </h2>
          <p className="max-w-2xl text-body-lg leading-body-lg tracking-body-lg text-fog">
            <MarkerText as="span">
              Explicit boundaries, a{" "}
              <Mark type="underline" color="var(--color-orange)">
                deterministic
              </Mark>{" "}
              bootstrap and a registry you can inspect. Kerith keeps the
              architecture of your Express app visible, validated and easy to
              change.
            </MarkerText>
          </p>
        </div>

        <div className="mt-64 grid grid-cols-1 gap-px border border-graphite bg-graphite sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ index, tag, title, description, code }) => (
            <article
              key={index}
              className="flex flex-col gap-16 bg-carbon p-32 transition-colors duration-150 ease-mechanical hover:bg-obsidian"
            >
              <div className="flex items-center justify-between font-mono text-caption">
                <span className="text-orange">{index}</span>
                <span className="text-fog">{tag}</span>
              </div>

              <h3 className="text-subheading leading-subheading tracking-subheading font-medium text-bone">
                {title}
              </h3>
              <p className="text-body-sm leading-body-sm tracking-body-sm text-fog">
                {description}
              </p>

              <code className="mt-auto border-t border-graphite pt-16 font-mono text-caption text-mist">
                {code}
              </code>
            </article>
          ))}
        </div>

        <div className="mt-32 flex flex-col items-start justify-between gap-16 border-t border-graphite pt-24 sm:flex-row sm:items-center">
          <p className="font-mono text-caption text-fog">
            No decorators. No metadata. Just functions that register once at import time.
          </p>
          <div className="flex flex-row flex-wrap items-center gap-24">
            <a
              href="#how-it-works"
              className={`inline-flex items-center gap-8 font-mono text-caption text-fog transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
            >
              How it works <span aria-hidden="true">↓</span>
            </a>
            <a
              href="/docs"
              className={`inline-flex items-center gap-8 font-mono text-caption text-orange transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
            >
              Explore the docs <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
