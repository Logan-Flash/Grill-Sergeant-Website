import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="section-wrap">
      <div className="grid gap-8 lg:grid-cols-2">
        <article className="card">
          <h1 className="mb-4 text-4xl font-heading uppercase">Contact Grill Sergeant</h1>
          <p className="mb-6 text-neutral-700">This page is intentionally simple so prospects can convert quickly without digging through extra content.</p>
          <ul className="space-y-2 text-neutral-700">
            <li>Toronto, ON, Canada</li>
            <li>+1 (647) 986-1306</li>
            <li>grillsergeantgta@gmail.com</li>
            <li>Mon-Fri 08:00-19:00</li>
          </ul>
        </article>

        <article className="card">
          <h2 className="text-2xl font-bold">Book Online</h2>
          <p className="mt-2 text-sm text-neutral-600">Wire this form to Supabase table: inquiries</p>

          <form className="mt-4 space-y-3">
            <input className="w-full rounded-lg border border-neutral-300 px-3 py-2" placeholder="Name" />
            <input className="w-full rounded-lg border border-neutral-300 px-3 py-2" placeholder="Email" type="email" />
            <input className="w-full rounded-lg border border-neutral-300 px-3 py-2" placeholder="Phone" />
            <textarea className="w-full rounded-lg border border-neutral-300 px-3 py-2" placeholder="Tell us about your grill" rows={4} />
            <button type="button" className="btn-primary w-full">Submit Inquiry</button>
          </form>

          <p className="mt-4 text-xs text-neutral-500">
            For immediate bookings, call directly or create an account.
            <Link href="/signup" className="ml-1 font-semibold text-ember-700">Sign up</Link>
          </p>
        </article>
      </div>
    </section>
  );
}
