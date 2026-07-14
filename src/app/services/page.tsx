const tiers = [
  {
    name: "Basic BBQ (3-4 Burner)",
    price: "C$160",
    features: ["All grates cleaned", "Cook box cleaned/restored", "Exterior cleaned and polished", "Interior deep clean"],
  },
  {
    name: "Premium BBQ (5 Burner)",
    price: "C$200",
    features: ["All grates cleaned", "Cook box cleaned/restored", "Side burner cleaned", "Interior + exterior detail clean"],
  },
  {
    name: "Smokers and Ovens",
    price: "C$150",
    features: ["Grate cleaning", "Interior cleaning", "Exterior cleaning"],
  },
];

export default function ServicesPage() {
  return (
    <section className="section-wrap">
      <h1 className="mb-3 text-4xl font-heading uppercase">Services and Pricing</h1>
      <p className="mb-8 max-w-2xl text-neutral-700">Use these starter packages as editable defaults while you fine-tune pricing for neighborhoods, grill sizes, and add-ons.</p>

      <div className="grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <article key={tier.name} className="card">
            <p className="text-sm font-semibold uppercase tracking-wider text-ember-700">Package</p>
            <h2 className="mt-1 text-2xl font-bold">{tier.name}</h2>
            <p className="mt-3 text-3xl font-heading">{tier.price}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
