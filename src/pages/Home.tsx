import { Button } from "../components/Button";
import { Section } from "../components/Section";
import { SystemVisual } from "../components/SystemVisual";

const capabilities = [
  {
    title: "Internal AI tools",
    body: "Purpose-built assistants and decision-support tools for teams that need secure, source-aware AI inside existing operations.",
  },
  {
    title: "Workflow automation",
    body: "AI-assisted routing, drafting, summarization, and handoff workflows that reduce repetitive work while preserving review points.",
  },
  {
    title: "Enterprise knowledge systems",
    body: "Structured retrieval across documents, policies, and operational knowledge with permissions, citations, and governance in mind.",
  },
];

const principles = [
  "Designed around business process, not demos",
  "Grounded in approved documents and sources",
  "Built with human judgment and auditability in the loop",
];

export function Home() {
  return (
    <>
      <Section className="py-14 lg:py-20" variant="surface">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase text-brand-teal">
              Enterprise AI systems
            </p>
            <h1 className="text-4xl font-semibold text-brand-ink sm:text-5xl lg:text-6xl">
              Secure internal AI systems for practical enterprise work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
              Baruwon Systems builds secure internal AI tools, workflow
              automation, and enterprise knowledge systems that help businesses
              work faster, search smarter, and reduce repetitive manual work.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/services">Explore services</Button>
              <Button to="/contact" variant="secondary">
                Start a conversation
              </Button>
            </div>
          </div>
          <SystemVisual />
        </div>
      </Section>

      <Section
        description="Baruwon focuses on the systems work around AI: the sources, workflows, controls, review steps, and operating habits that make tools useful inside real organizations."
        eyebrow="What we build"
        title="AI capabilities shaped for internal operations."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {capabilities.map((capability) => (
            <article
              className="rounded-md border border-brand-line bg-white p-6"
              key={capability.title}
            >
              <h3 className="text-xl font-semibold text-brand-ink">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                {capability.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        description="The goal is not to remove judgment from the business. It is to give teams better context, faster preparation, and cleaner handoffs where repetitive manual work slows them down."
        eyebrow="Operating principles"
        title="Calm, controlled, and enterprise-ready."
        variant="soft"
      >
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((principle) => (
            <div
              className="rounded-md border border-brand-line bg-white p-5"
              key={principle}
            >
              <p className="text-sm font-semibold leading-6 text-brand-ink">
                {principle}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section variant="surface">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase text-brand-teal">
              Featured systems
            </p>
            <h2 className="text-3xl font-semibold text-brand-ink sm:text-4xl">
              Start with a focused internal AI surface.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-md border border-brand-line bg-brand-paper p-6">
              <h3 className="text-xl font-semibold text-brand-ink">
                Internal AI Knowledge Assistant
              </h3>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                Give teams a secure way to search policies, documents, and
                operating knowledge with source-grounded responses.
              </p>
              <div className="mt-5">
                <Button to="/internal-ai-knowledge-assistant" variant="secondary">
                  View assistant
                </Button>
              </div>
            </article>
            <article className="rounded-md border border-brand-line bg-brand-paper p-6">
              <h3 className="text-xl font-semibold text-brand-ink">
                AI Workflow Automation
              </h3>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                Reduce repetitive routing, drafting, and packet preparation
                while keeping owners and approvals visible.
              </p>
              <div className="mt-5">
                <Button to="/ai-workflow-automation" variant="secondary">
                  View automation
                </Button>
              </div>
            </article>
          </div>
        </div>
      </Section>
    </>
  );
}
