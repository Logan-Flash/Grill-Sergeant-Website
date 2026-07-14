import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <section className="section-wrap">
      <div className="card">
        <p className="text-sm font-semibold uppercase tracking-widest text-ember-700">User Dashboard</p>
        <h1 className="mt-2 text-4xl font-heading uppercase">Welcome, {user.user_metadata.full_name ?? "Grill Sergeant Client"}</h1>
        <p className="mt-3 text-neutral-700">This protected route is ready for bookings, history, and account settings.</p>
      </div>
    </section>
  );
}
