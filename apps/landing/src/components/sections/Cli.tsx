import { Mark, MarkerText } from "@/components/kokonutui/marker-text";
import TypewriterTitle from "@/components/kokonutui/type-writer";
import { focusRing } from "@/lib/ui";

const OUTPUT: { text: string; tone: string }[] = [
  { text: "", tone: "" },
  { text: "Kerith Architecture Analysis", tone: "text-fog" },
  { text: "✔ auth [nd_a1b2c3] — OK", tone: "text-green" },
  { text: "✗ orders — 1 problem(s)", tone: "text-coral-red" },
  {
    text: '  WARN  Undeclared import: "orders" → "users"',
    tone: "text-fog",
  },
  {
    text: '         Add "users" to the imports array in Module()',
    tone: "text-fog",
  },
];

const VIOLATIONS = [
  {
    key: "private-import",
    title: "Private import",
    description: "A module reaches into another module's internal path.",
  },
  {
    key: "undeclared-import",
    title: "Undeclared import",
    description: "A dependency is used but missing from the imports array.",
  },
  {
    key: "circular-dependency",
    title: "Circular dependency",
    description: "A cycle is found in the declared dependency graph.",
  },
];

const Cli = () => {
  return (
    <section
      id="cli"
      aria-labelledby="cli-title"
      className="w-full scroll-mt-header border-t border-graphite bg-void"
    >
      <div className="mx-auto w-full max-w-7xl px-24 py-128">
        <div className="flex max-w-3xl flex-col gap-24">
          <p className="flex items-center gap-12 font-mono text-caption uppercase tracking-wider text-fog">
            <span className="size-8 bg-orange" aria-hidden="true" />
            03 / CLI &amp; CI
          </p>
          <h2
            id="cli-title"
            className="text-heading-sm leading-heading-sm tracking-heading-sm font-semibold text-paper md:text-heading md:leading-heading md:tracking-heading"
          >
            <MarkerText as="span">
              Audit the architecture, not{" "}
              <Mark type="strike" color="var(--color-orange)">
                the runtime
              </Mark>
              .
            </MarkerText>
          </h2>
          <p className="max-w-2xl text-body-lg leading-body-lg tracking-body-lg text-fog">
            kerith check analyses structural integrity without starting the app.
            Run it locally or in CI: --strict exits with code 1 on violations and
            --format json produces a machine-readable report.
          </p>
        </div>

        <div className="mt-64 grid grid-cols-1 items-start gap-64 lg:grid-cols-2">
          <div className="w-full border border-graphite bg-obsidian">
            <div className="flex h-36 items-center justify-between border-b border-graphite px-16 font-mono text-caption text-fog">
              <span>terminal</span>
              <span className="text-fog">kerith check</span>
            </div>
            <pre className="overflow-x-auto px-24 py-24 font-mono text-caption leading-body-sm sm:text-body-sm">
              <code>
                <span className="block min-h-[1.6em] text-bone">
                  <span className="text-fog">$ </span>
                  <TypewriterTitle
                    as="span"
                    sequences={[
                      { text: "pnpm exec kerith check --strict --format json" },
                    ]}
                    typingSpeed={26}
                    startDelay={250}
                    autoLoop={false}
                    naturalVariance={false}
                    typos={false}
                    className="inline-flex w-auto justify-start text-bone dark:text-bone"
                    textClassName="text-[1em] leading-[1.6] @lg:text-[1em] @2xl:text-[1em]"
                  />
                </span>
                {OUTPUT.map(({ text, tone }, i) => (
                  <span key={i} className={`block min-h-[1.6em] ${tone}`}>
                    {text || "\u00a0"}
                  </span>
                ))}
              </code>
            </pre>
            <div className="border-t border-graphite px-16 py-12 font-mono text-caption text-fog">
              No server boot · no runtime cost · CI friendly
            </div>
          </div>

          <div className="flex flex-col gap-24">
            <div className="border border-graphite bg-obsidian p-32">
              <h3 className="mb-24 font-mono text-caption uppercase tracking-wider text-bone">
                What it catches
              </h3>
              <ul className="flex flex-col">
                {VIOLATIONS.map(({ key, title, description }) => (
                  <li
                    key={key}
                    className="flex flex-col gap-4 border-t border-graphite py-16 first:border-t-0 first:pt-0"
                  >
                    <span className="flex flex-row items-center gap-8">
                      <span className="text-body-sm text-bone">{title}</span>
                      <code className="font-mono text-caption text-orange">{key}</code>
                    </span>
                    <span className="text-body-sm leading-body-sm tracking-body-sm text-fog">
                      {description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-graphite bg-obsidian p-32">
              <div className="mb-16 flex items-center justify-between font-mono text-caption text-fog">
                <span>.github/workflows/ci.yml</span>
                <span className="text-fog">yaml</span>
              </div>
              <pre className="overflow-x-auto font-mono text-caption leading-body-sm text-mist">
                <code>
                  <span className="block text-fog"># Check architecture</span>
                  <span className="block">
                    - name: Check architecture
                  </span>
                  <span className="block">
                    {"  "}run: pnpm exec kerith check --strict --format json
                  </span>
                </code>
              </pre>
            </div>

            <a
              href="/docs/cli"
              className={`inline-flex w-fit items-center gap-8 font-mono text-caption text-orange transition-colors duration-150 ease-mechanical hover:text-bone ${focusRing}`}
            >
              Read the CLI reference <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cli;
