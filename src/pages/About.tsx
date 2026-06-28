import { Button } from "../components/Button";
import { Section } from "../components/Section";

const principles = [
  "Practical systems over novelty demos",
  "Human review where judgment matters",
  "Security, permissions, and source quality from the start",
  "Clear ownership for every workflow and knowledge surface",
];

export function About() {
  return (
    <>
      <Section variant="surface">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
              About
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold text-brand-ink sm:text-5xl">
              Enterprise AI work benefits from careful systems thinking.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
              Baruwon Systems helps organizations design internal AI tools that
              fit their operations, security needs, and decision-making habits.
            </p>
          </div>
          <div className="rounded-md border border-brand-line bg-brand-paper p-6">
            <p className="text-sm font-semibold text-brand-ink">Positioning</p>
            <p className="mt-3 text-sm leading-6 text-brand-muted">
              Baruwon Systems builds secure internal AI tools, workflow
              automation, and enterprise knowledge systems that help businesses
              work faster, search smarter, and reduce repetitive manual work.
            </p>
          </div>
        </div>
      </Section>

      <Section
        description="The company is focused on practical implementation: understanding how teams work, identifying where AI can assist responsibly, and building durable systems around real constraints."
        eyebrow="Working style"
        title="Built for teams that need trust, not theater."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {principles.map((principle) => (
            <div
              className="rounded-md border border-brand-line bg-white p-6"
              key={principle}
            >
              <p className="text-lg font-semibold text-brand-ink">{principle}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section variant="soft">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-brand-ink">
              Start with a focused pilot.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-brand-muted">
              A strong first engagement usually targets one high-value knowledge
              or workflow problem, proves the operating model, and creates a
              clear path to expand.
            </p>
          </div>
          <Button to="/contact">Contact Baruwon</Button>
        </div>
      </Section>
    </>
  );
}
