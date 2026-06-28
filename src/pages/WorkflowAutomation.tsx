import { Button } from "../components/Button";
import { Section } from "../components/Section";

const workflowSteps = [
  {
    title: "Intake",
    body: "Capture requests, documents, and context in a structured way.",
  },
  {
    title: "Assist",
    body: "Summarize, classify, draft, compare, or prepare packets for review.",
  },
  {
    title: "Route",
    body: "Move work to the right owner with relevant context attached.",
  },
  {
    title: "Review",
    body: "Keep approvals, edits, and judgment visible before action is taken.",
  },
];

const examples = [
  "Document triage and summary packets",
  "Renewal and approval preparation",
  "Internal request routing",
  "Recurring reporting workflows",
  "Policy exception review support",
  "Operations handoff checklists",
];

export function WorkflowAutomation() {
  return (
    <>
      <Section variant="surface">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
            AI Workflow Automation
          </p>
          <h1 className="text-4xl font-semibold text-brand-ink sm:text-5xl">
            Reduce repetitive manual work without hiding human judgment.
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-muted">
            Baruwon builds AI-assisted workflows for teams that need better
            routing, faster preparation, cleaner summaries, and visible review
            points inside everyday operations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact">Discuss an automation workflow</Button>
            <Button to="/internal-ai-knowledge-assistant" variant="secondary">
              Explore knowledge systems
            </Button>
          </div>
        </div>
      </Section>

      <Section
        description="Automation should make the workflow easier to operate, not harder to trust. The right system keeps owners, source material, status, and review responsibilities clear."
        eyebrow="Workflow pattern"
        title="A practical model for AI-assisted operations."
      >
        <div className="grid gap-4 md:grid-cols-4">
          {workflowSteps.map((step) => (
            <article
              className="rounded-md border border-brand-line bg-white p-6"
              key={step.title}
            >
              <h2 className="text-xl font-semibold text-brand-ink">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-brand-muted">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        description="These workflows are strong candidates when teams already perform the same review, routing, or preparation work many times each week."
        eyebrow="Automation candidates"
        title="Common places to start."
        variant="soft"
      >
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {examples.map((example) => (
            <div
              className="rounded-md border border-brand-line bg-white px-5 py-4 text-sm font-semibold text-brand-ink"
              key={example}
            >
              {example}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
