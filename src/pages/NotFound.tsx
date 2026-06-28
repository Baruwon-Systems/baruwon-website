import { Button } from "../components/Button";
import { Section } from "../components/Section";

export function NotFound() {
  return (
    <Section variant="surface">
      <div className="max-w-2xl">
        <p className="mb-4 text-sm font-semibold uppercase text-brand-teal">
          Page not found
        </p>
        <h1 className="text-4xl font-semibold text-brand-ink">
          This page is not available.
        </h1>
        <p className="mt-4 text-base leading-7 text-brand-muted">
          The page may have moved, or the URL may be incorrect.
        </p>
        <div className="mt-8">
          <Button to="/">Return home</Button>
        </div>
      </div>
    </Section>
  );
}
