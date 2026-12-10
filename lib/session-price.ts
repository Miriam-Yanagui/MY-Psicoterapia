import "server-only";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function readSessionPrice() {
  try {
    const { data, error } = await createServerSupabaseClient().rpc("session_price_minor")
      .abortSignal(AbortSignal.timeout(1200));
    return !error && (data === 60000 || data === 80000) ? data : null;
  } catch {
    return null;
  }
}
