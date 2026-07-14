import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-wrap text-center">
      <h1 className="text-5xl font-heading uppercase">404</h1>
      <p className="mt-3 text-neutral-700">That page is off the grill.</p>
      <Link href="/" className="btn-primary mt-6">Back home</Link>
    </section>
  );
}
