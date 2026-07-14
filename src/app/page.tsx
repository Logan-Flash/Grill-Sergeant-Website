import Link from "next/link";

const promise = [
  "Professional deep clean for BBQs, smokers, and ovens",
  "Local student-led team with reliable communication",
  "Detail-first service that protects your investment",
];

export default function HomePage() {
  return (
    <>
      <section className="section-wrap grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-ember-700">Toronto and GTA</p>
          <h1 className="mb-4 text-5xl font-heading uppercase leading-none sm:text-6xl">Cleaned. Revived. Ready to Grill.</h1>
          <p className="mb-8 max-w-xl text-lg text-neutral-700">
            Grill Sergeant restores BBQs and smokers so you can cook with confidence. We combine precision cleaning with a high-trust service experience.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">Book a Cleaning</Link>
            <Link href="/services" className="btn-secondary">View Services</Link>
          </div>
        </div>

        <div className="card border-none bg-[linear-gradient(135deg,#1f1a16,#9a3412)] p-8 text-white shadow-xl">
          <h2 className="text-3xl font-heading uppercase">The Grill Sergeant Standard</h2>
          <ul className="mt-6 space-y-4 text-sm sm:text-base">
            {promise.map((item) => (
              <li key={item} className="rounded-lg border border-white/20 bg-white/10 p-3">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-wrap pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="card">
            <h3 className="mb-2 text-xl font-bold">About Us</h3>
            <p className="text-neutral-700">We are a group of local university students passionate about bringing premium cleaning service to our community.</p>
            <Link href="/about" className="mt-4 inline-block text-sm font-semibold text-ember-700">Read our story</Link>
          </article>
          <article className="card">
            <h3 className="mb-2 text-xl font-bold">Client Results</h3>
            <p className="text-neutral-700">Social proof and testimonials are built into this skeleton so trust signals can scale as your business grows.</p>
            <Link href="/services" className="mt-4 inline-block text-sm font-semibold text-ember-700">See services</Link>
          </article>
          <article className="card">
            <h3 className="mb-2 text-xl font-bold">Contact First</h3>
            <p className="text-neutral-700">A dedicated contact page with clear call-to-action keeps booking friction low on desktop and mobile.</p>
            <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-ember-700">Contact Grill Sergeant</Link>
          </article>
        </div>
      </section>
    </>
  );
}
