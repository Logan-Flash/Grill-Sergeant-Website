import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <section className="section-wrap">
      <div className="card">
        <h1 className="text-4xl font-heading uppercase">Admin Skeleton</h1>
        <p className="mt-3 text-neutral-700">Welcome, {profile?.full_name ?? "Admin"}. This area is ready for leads, bookings, and testimonials.</p>
      </div>
    </section>
  );
}
