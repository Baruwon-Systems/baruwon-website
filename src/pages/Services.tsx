import { Button } from "../components/Button";
import { Section } from "../components/Section";

const serviceCategories = [
  {
    category: "1. Consulting Services",
    description: "Advisory engagements to help your team map processes and prepare for internal AI pilot projects.",
    items: [
      {
        title: "AI Discovery Consultation",
        price: "$150",
        billing: "One-time payment",
        outcome: "Identify priority manual bottlenecks, construct an initial AI readiness scorecard, and map source document assets.",
        agents: ["Research Agent", "Discovery Agent"]
      },
      {
        title: "AI Workflow Assessment",
        price: "$750",
        billing: "One-time payment",
        outcome: "Deep-dive mapping of one business process, outlining requirements, risk analysis, and presenting a concrete RAG/Automation pilot blueprint.",
        agents: ["Process Analysis Agent", "Requirements Agent", "Risk/Feasibility Agent", "Report Agent"]
      }
    ]
  },
  {
    category: "2. Implementation Services",
    description: "Constrained deployment pilots delivering active internal AI interfaces integrated into your operations.",
    items: [
      {
        title: "Internal RAG Pilot",
        price: "$2,500",
        billing: "50% deposit, 50% completion",
        outcome: "A secure search and assistant interface connected to 1 document library source. Grounded, citation-backed answers with strict refusal rules.",
        agents: ["Document Ingestion Agent", "Retrieval Agent", "Answer Agent", "Citation/QA Agent", "Admin/Monitoring Agent"]
      },
      {
        title: "AI Sales/Reporting Automation Pilot",
        price: "$2,000",
        billing: "50% deposit, 50% completion",
        outcome: "A document processing pipeline (e.g. RFQ intake, website crawlers, business analysis, and deterministic report generation).",
        agents: ["Lead/Intake Agent", "Analysis Agent", "Report Generator", "Proposal Agent", "QA Agent"]
      }
    ]
  },
  {
    category: "3. Managed Services",
    description: "Ongoing operations, analytics, tuning, and monitoring of active client agent systems.",
    items: [
      {
        title: "Monthly Support and Maintenance",
        price: "$250/month",
        billing: "Subscription",
        outcome: "System uptime monitoring, API endpoint validation, minor prompt tuning, and standard error resolution.",
        agents: ["Monitoring Agent", "Support Triage Agent", "Incident Agent"]
      },
      {
        title: "Enhanced Support and Optimization",
        price: "$500/month",
        billing: "Subscription",
        outcome: "Includes monthly audit logs review, deep query logs analytics, advanced prompt/embedding tuning, and priority resolution SLA.",
        agents: ["Monitoring Agent", "Support Triage Agent", "Incident Agent", "Optimization Agent"]
      }
    ]
  },
  {
    category: "4. Custom Development",
    description: "Tailored agent engineering and integrations designed for unique organization workflows.",
    items: [
      {
        title: "Custom AI Automation Project",
        price: "Starting at $3,500",
        billing: "Custom invoice with milestones",
        outcome: "End-to-end custom multi-agent team configured to operate complex client workflows and legacy software integrations.",
        agents: ["Orchestrator Agent", "Task-Specific Sub-Agents"]
      },
      {
        title: "Additional Development Block",
        price: "$900",
        billing: "Prepaid one-time (10 Hours)",
        outcome: "10-hour engineering block for feature updates, database expansions, system extensions, and custom API adjustments.",
        agents: ["Engineering Agent", "Testing Agent", "Documentation Agent"]
      }
    ]
  }
];

export function Services() {
  return (
    <>
      <Section variant="surface">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
            Pricing & Services Catalog
          </p>
          <h1 className="text-4xl font-semibold text-brand-ink sm:text-5xl">
            Clean service structures mapped to practical AI agents.
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-muted">
            We list our business outcomes and scope constraints transparently. Below is our 
            aligned pricing catalog detailing which internal agents power each project tier.
          </p>
        </div>
      </Section>

      {serviceCategories.map((cat) => (
        <Section
          key={cat.category}
          eyebrow="Taxonomy Category"
          title={cat.category}
          description={cat.description}
          variant="soft"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {cat.items.map((item) => (
              <article
                className="flex flex-col justify-between rounded-lg border border-brand-line bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
                key={item.title}
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-brand-line pb-4">
                    <h3 className="text-xl font-semibold text-brand-ink">
                      {item.title}
                    </h3>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-brand-teal">{item.price}</p>
                      <p className="text-xs text-brand-muted uppercase font-medium">{item.billing}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold text-brand-teal uppercase tracking-wider">Business Outcome & Scope</h4>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                      {item.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-line">
                  <h4 className="text-xs font-semibold text-brand-teal uppercase tracking-wider mb-2">Delivery Agents Included</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {item.agents.map((agent) => (
                      <span 
                        key={agent}
                        className="inline-flex items-center rounded-md bg-brand-paper px-2 py-1 text-xs font-medium text-brand-ink border border-brand-line"
                      >
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
      ))}

      <Section
        description="Every pilot engagement is constrained to one clear workflow and document library. This allows us to deliver high precision and reliable human-in-the-loop review points."
        eyebrow="Scope Guarantee"
        title="Ready to get started?"
        variant="surface"
      >
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button to="/contact">Request a Discovery Session</Button>
          <Button to="/about" variant="secondary">Learn About Our Principles</Button>
        </div>
      </Section>
    </>
  );
}
