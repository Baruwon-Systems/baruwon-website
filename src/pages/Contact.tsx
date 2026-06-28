import { Button } from "../components/Button";
import { Section } from "../components/Section";

const inquiryFields = [
  "Name and work email",
  "Company and team",
  "Workflow or knowledge problem",
  "Systems involved",
  "Security or access requirements",
  "Timeline and decision owner",
];

const contactEmail = "contact@baruwonsystems.com";
const contactHref = `mailto:${contactEmail}?subject=Baruwon%20Systems%20inquiry`;

export function Contact() {
  return (
    <>
      <Section variant="surface">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
              Contact
            </p>
            <h1 className="text-4xl font-semibold text-brand-ink sm:text-5xl">
              Discuss an internal AI system or automation opportunity.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-muted">
              Share the workflow, knowledge source, or operating bottleneck you
              want to improve. Baruwon Systems can help shape a practical first
              engagement.
            </p>
            <div className="mt-6 rounded-md border border-brand-line bg-brand-paper p-4">
              <p className="text-sm font-semibold text-brand-ink">
                Direct email
              </p>
              <a
                className="mt-2 inline-block text-lg font-semibold text-brand-teal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                For project inquiries, workflow reviews, or internal AI system
                discussions, email Baruwon Systems directly.
              </p>
            </div>
            <div className="mt-8">
              <Button href={contactHref}>
                Email Baruwon Systems
              </Button>
            </div>
          </div>

          <div className="rounded-md border border-brand-line bg-brand-paper p-6">
            <h2 className="text-xl font-semibold text-brand-ink">
              Inquiry details
            </h2>
            <div className="mt-5 grid gap-3">
              {inquiryFields.map((field) => (
                <div
                  className="rounded-md border border-brand-line bg-white px-4 py-3 text-sm font-medium text-brand-ink"
                  key={field}
                >
                  {field}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        description="The frontend MVP captures the fields a first conversation needs. Connect this form to your preferred inbox, CRM, or API endpoint when the backend is ready."
        eyebrow="MVP form"
        title="A clean intake surface for qualified AI systems work."
      >
        <form
          aria-describedby="contact-form-note"
          className="grid gap-5 rounded-md border border-brand-line bg-white p-6 shadow-panel"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-brand-ink">
              Name
              <input
                className="min-h-11 rounded-md border border-brand-line px-3 text-base outline-none transition focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
                name="name"
                type="text"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-brand-ink">
              Work email
              <input
                className="min-h-11 rounded-md border border-brand-line px-3 text-base outline-none transition focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
                name="email"
                type="email"
              />
            </label>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-brand-ink">
              Company
              <input
                className="min-h-11 rounded-md border border-brand-line px-3 text-base outline-none transition focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
                name="company"
                type="text"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-brand-ink">
              Focus area
              <select
                className="min-h-11 rounded-md border border-brand-line bg-white px-3 text-base outline-none transition focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
                name="focus"
              >
                <option>Internal AI knowledge assistant</option>
                <option>AI workflow automation</option>
                <option>Secure document intelligence</option>
                <option>AI consulting and system design</option>
              </select>
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium text-brand-ink">
            What should the system help with?
            <textarea
              className="min-h-36 rounded-md border border-brand-line px-3 py-3 text-base outline-none transition focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20"
              name="message"
            />
          </label>
          <p className="text-sm leading-6 text-brand-muted" id="contact-form-note">
            For the MVP, the primary contact action is email at {contactEmail}.
            These fields show the intake structure for a future connected form.
          </p>
          <div>
            <Button href={contactHref}>
              Send inquiry by email
            </Button>
          </div>
        </form>
      </Section>
    </>
  );
}
