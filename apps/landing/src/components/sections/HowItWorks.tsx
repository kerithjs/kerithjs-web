const STEPS = [
  {
    index: "01",
    title: "Resolve modules",
    description:
      "A glob finds every module directory. Each one must expose an index.ts or index.js as its entry point.",
  },
  {
    index: "02",
    title: "Activate aliases",
    description:
      "Each module gets a @modules/<name> alias, so cross-module imports stay clean and independent of relative paths.",
  },
  {
    index: "03",
    title: "Validate the graph",
    description:
      "Module(), Service() and Controller() register metadata. Imports, exports and circular dependencies are checked before boot completes.",
  },
  {
    index: "04",
    title: "Mount and expose",
    description:
      "Controller routers are mounted on Express with the configured prefix, and the final state is available through the registry.",
  },
];

const CODE: { text: string; tone?: string }[] = [
  { text: "// src/index.ts", tone: "text-fog" },
  { text: "import express from 'express'", tone: "text-mist" },
  { text: "import { createApp } from '@vlynk-studios/kerith-core'", tone: "text-mist" },
  { text: "" },
  { text: "const app = express()", tone: "text-mist" },
  {
    text: "const kerith = await createApp(app, { strict: true })",
    tone: "text-mist",
  },
  { text: "" },
  { text: "console.log(kerith.modules.length) // 3", tone: "text-mist" },
  { text: "console.log(kerith.routes.length)  // 5", tone: "text-mist" },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="w-full scroll-mt-header border-t border-graphite bg-void"
    >
      <div className="mx-auto w-full max-w-7xl px-24 py-128">
        <div className="flex max-w-3xl flex-col gap-24">
          <p className="flex items-center gap-12 font-mono text-caption uppercase tracking-wider text-fog">
            <span className="size-8 bg-orange" aria-hidden="true" />
            02 / How it works
          </p>
          <h2
            id="how-it-works-title"
            className="text-heading-sm leading-heading-sm tracking-heading-sm font-semibold text-paper md:text-heading md:leading-heading md:tracking-heading"
          >
            One deterministic bootstrap.
          </h2>
          <p className="max-w-2xl text-body-lg leading-body-lg tracking-body-lg text-fog">
            createApp() runs a fixed sequence inside a single AsyncLocalStorage
            context. If any step fails, the registry is cleaned up and the error
            is thrown before your server starts serving traffic.
          </p>
        </div>

        <div className="mt-64 grid grid-cols-1 items-start gap-64 lg:grid-cols-2">
          <ol className="flex flex-col border-t border-graphite">
            {STEPS.map(({ index, title, description }) => (
              <li
                key={index}
                className="grid grid-cols-[auto_1fr] gap-16 border-b border-graphite py-24 sm:grid-cols-[48px_1fr] sm:gap-24"
              >
                <span className="pt-4 font-mono text-caption text-orange">{index}</span>
                <div className="flex flex-col gap-8">
                  <h3 className="text-body font-semibold text-bone">{title}</h3>
                  <p className="text-body-sm leading-body-sm tracking-body-sm text-fog">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="w-full border border-graphite bg-obsidian">
            <div className="flex h-36 items-center justify-between border-b border-graphite px-16 font-mono text-caption text-fog">
              <span>src/index.ts</span>
              <span className="text-fog">typescript</span>
            </div>
            <pre className="overflow-x-auto px-24 py-24 font-mono text-caption leading-body-sm sm:text-body-sm">
              <code>
                {CODE.map(({ text, tone }, i) => (
                  <span key={i} className={`block min-h-[1.6em] ${tone ?? ""}`}>
                    {text || "\u00a0"}
                  </span>
                ))}
              </code>
            </pre>
            <div className="border-t border-graphite px-16 py-12 font-mono text-caption text-fog">
              8 steps · one context · full rollback on failure
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
