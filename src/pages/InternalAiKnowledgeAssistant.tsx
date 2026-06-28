import { Button } from "../components/Button";
import { Section } from "../components/Section";

const features = [
  {
    title: "Source-grounded answers",
    body: "Responses are designed around approved content, citations, and transparent source context.",
  },
  {
    title: "Permissions-aware retrieval",
    body: "Knowledge access should respect the same ownership and visibility rules teams already depend on.",
  },
  {
    title: "Operational knowledge capture",
    body: "Policies, guides, FAQs, and recurring decisions become easier to find and maintain.",
  },
  {
    title: "Reviewable outputs",
    body: "The assistant prepares answers and summaries that people can inspect before acting.",
  },
];

const useCases = [
  "Policy and procedure lookup",
  "Document-backed onboarding support",
  "Sales, operations, and support knowledge search",
  "Secure document intelligence for internal teams",
];

export function InternalAiKnowledgeAssistant() {
  return (
    <>
      <Section variant="surface">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
            Internal AI Knowledge Assistant
          </p>
          <h1 className="text-4xl font-semibold text-brand-ink sm:text-5xl">
            Help teams search smarter across approved company knowledge.
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-muted">
            Baruwon designs internal knowledge assistants that make documents,
            policies, and operating knowledge easier to query while keeping
            source quality, permissions, and human review visible.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact">Discuss a knowledge assistant</Button>
            <Button to="/services" variant="secondary">
              See services
            </Button>
          </div>
        </div>
      </Section>

      <Section
        description="A useful assistant is more than a chat window. It needs curated sources, permissions, retrieval design, answer patterns, review habits, and maintenance ownership."
        eyebrow="System design"
        title="Built around trusted sources and operational controls."
      >
        <div className="grid gap-4 md:grid-cols-2">
          {features.map((feature) => (
            <article
              className="rounded-md border border-brand-line bg-white p-6"
              key={feature.title}
            >
              <h2 className="text-xl font-semibold text-brand-ink">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        description="A first version can focus on one department, one knowledge domain, or one high-friction set of documents."
        eyebrow="Use cases"
        title="Good starting points for an internal assistant."
        variant="soft"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {useCases.map((useCase) => (
            <div
              className="rounded-md border border-brand-line bg-white px-5 py-4 text-sm font-semibold text-brand-ink"
              key={useCase}
            >
              {useCase}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
