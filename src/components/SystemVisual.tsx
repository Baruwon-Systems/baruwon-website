const activity = [
  { label: "Policy source matched", status: "Reviewed" },
  { label: "Vendor packet summarized", status: "Draft" },
  { label: "Approval route prepared", status: "Human review" },
];

const metrics = [
  { label: "Sources", value: "42" },
  { label: "Owners", value: "8" },
  { label: "Queues", value: "5" },
];

export function SystemVisual() {
  return (
    <div
      aria-label="Illustration of a secure internal AI workspace"
      className="rounded-md border border-brand-line bg-white p-4 shadow-panel"
      role="img"
    >
      <div className="flex items-center justify-between border-b border-brand-line pb-4">
        <div>
          <p className="text-sm font-semibold text-brand-ink">Knowledge workspace</p>
          <p className="text-xs text-brand-muted">Permissions-aware internal search</p>
        </div>
        <span className="rounded-md border border-brand-line px-2 py-1 text-xs font-medium text-brand-teal">
          Secure
        </span>
      </div>

      <div className="grid gap-4 py-4 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-md border border-brand-line bg-brand-paper p-4">
          <p className="text-xs font-semibold uppercase text-brand-muted">Question</p>
          <p className="mt-3 text-lg font-semibold text-brand-ink">
            Which supplier policy applies to Q3 renewals?
          </p>
          <div className="mt-5 grid gap-2">
            <div className="h-2 w-full rounded-md bg-brand-line" />
            <div className="h-2 w-11/12 rounded-md bg-brand-line" />
            <div className="h-2 w-7/12 rounded-md bg-brand-line" />
          </div>
          <div className="mt-6 rounded-md border border-brand-line bg-white p-3">
            <p className="text-sm font-medium text-brand-ink">Answer draft</p>
            <p className="mt-2 text-sm leading-6 text-brand-muted">
              Applies section 4.2 when finance approval and legal review are both
              present. Includes citations for each condition.
            </p>
          </div>
        </div>

        <div className="grid gap-3">
          {activity.map((item) => (
            <div
              className="rounded-md border border-brand-line bg-white p-3"
              key={item.label}
            >
              <p className="text-sm font-medium text-brand-ink">{item.label}</p>
              <p className="mt-1 text-xs text-brand-muted">{item.status}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 border-t border-brand-line pt-4">
        {metrics.map((item) => (
          <div className="rounded-md bg-brand-soft p-3" key={item.label}>
            <p className="text-lg font-semibold text-brand-ink">{item.value}</p>
            <p className="text-xs text-brand-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
