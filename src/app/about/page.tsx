export default function AboutPage() {
  return (
    <section className="section-wrap">
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <article className="card">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ember-700">About Grill Sergeant</p>
          <h1 className="mb-4 text-4xl font-heading uppercase">Local Team, Detail-Driven Service</h1>
          <p className="mb-4 text-neutral-700">
            We are a group of local university students passionate about providing a unique service to our community.
            After gaining experience in corporate roles, we launched Grill Sergeant to focus on BBQ, smoker, and oven cleaning,
            plus assembly support.
          </p>
          <p className="text-neutral-700">
            Our mission is simple: deliver spotless results, respectful service, and consistent communication so your equipment is ready for your next cookout.
          </p>
        </article>

        <aside className="card bg-charcoal text-white">
          <h2 className="text-2xl font-heading uppercase">Why Clients Stay</h2>
          <ul className="mt-4 space-y-2 text-sm text-neutral-200">
            <li>Fast response and transparent pricing</li>
            <li>Careful restoration approach, not rushed cleaning</li>
            <li>Friendly team and on-time arrival windows</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
