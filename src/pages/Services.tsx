import { Button } from "../components/Button";
import { Section } from "../components/Section";

const services = [
  {
    title: "Internal AI tools",
    body: "Custom assistants and workflow surfaces for teams that need AI inside controlled business processes.",
  },
  {
    title: "Workflow automation",
    body: "Automation design for routing, summarization, drafting, review packets, status updates, and repetitive handoffs.",
  },
  {
    title: "Enterprise knowledge systems",
    body: "Knowledge architecture, retrieval design, and source governance for searchable internal information.",
  },
  {
    title: "Secure document intelligence",
    body: "Document processing patterns that help teams extract, compare, summarize, and review business documents.",
  },
  {
    title: "Practical AI consulting",
    body: "Roadmaps, pilots, operating models, and implementation guidance for responsible internal AI adoption.",
  },
];

const process = [
  "Map the workflow and source landscape",
  "Design a narrow pilot with clear review points",
  "Build and test with real operating examples",
  "Harden permissions, maintenance, and rollout practices",
];

export function Services() {
  return (
    <>
      <Section variant="surface">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
            Services
          </p>
          <h1 className="text-4xl font-semibold text-brand-ink sm:text-5xl">
            AI systems design for internal tools, knowledge, and operations.
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-muted">
            Baruwon Systems helps teams move from scattered AI experiments to
            reliable internal systems with defined sources, controls, ownership,
            and clear business use.
          </p>
        </div>
      </Section>

      <Section
        description="Services can be delivered as focused pilots, implementation projects, or advisory support for teams building internal AI capabilities."
        eyebrow="Capabilities"
        title="Focused support for enterprise AI implementation."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              className="rounded-md border border-brand-line bg-white p-6"
              key={service.title}
            >
              <h2 className="text-xl font-semibold text-brand-ink">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                {service.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        description="A practical engagement starts small enough to validate, but structured enough to become part of the business if it works."
        eyebrow="Delivery model"
        title="From discovery to a controlled pilot."
        variant="soft"
      >
        <div className="grid gap-4 md:grid-cols-4">
          {process.map((step, index) => (
            <div
              className="rounded-md border border-brand-line bg-white p-5"
              key={step}
            >
              <p className="text-sm font-semibold text-brand-teal">
                Step {index + 1}
              </p>
              <p className="mt-3 text-sm font-semibold leading-6 text-brand-ink">
                {step}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button to="/contact">Plan an AI systems pilot</Button>
        </div>
      </Section>
    </>
  );
}
