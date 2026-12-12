import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type EarlyAccessPayload = {
  full_name: string;
  work_email: string;
  business_name: string;
  service_type: string;
  employees: string;
  plan?: string | null;
  source?: string;
};

export type EarlyAccessResult =
  | { status: "stored" }
  | { status: "unconfigured" }
  | { status: "duplicate" }
  | { status: "error"; message: string };

let client: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient | null {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) return null;
  if (!client) client = createClient(url, anonKey, { auth: { persistSession: false } });
  return client;
}

/**
 * Integration point for the early-access list.
 *
 * When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are present, the form
 * inserts into the `early_access` table using the public anon key. The SQL in
 * supabase/migrations/0001_early_access.sql enables insert-only access through
 * RLS, so the public key cannot read submissions.
 *
 * Without those environment variables this returns `unconfigured` and the UI
 * clearly tells the visitor that nothing was stored.
 */
export async function submitEarlyAccess(payload: EarlyAccessPayload): Promise<EarlyAccessResult> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    return { status: "unconfigured" };
  }

  try {
    const { error } = await supabase.from("early_access").insert({
      full_name: payload.full_name,
      work_email: payload.work_email,
      business_name: payload.business_name,
      service_type: payload.service_type,
      employees: payload.employees,
      plan: payload.plan ?? null,
      source: payload.source ?? "website",
    });

    if (!error) return { status: "stored" };

    if (error.code === "23505") return { status: "duplicate" };

    console.error("Early-access submission failed:", error.message);
    return {
      status: "error",
      message: "We couldn't send your request. Please try again in a moment.",
    };
  } catch (error) {
    console.error("Early-access submission failed:", error);
    return {
      status: "error",
      message: "We couldn't reach the server. Check your connection and try again.",
    };
  }
}
