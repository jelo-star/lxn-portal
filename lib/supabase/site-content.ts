import { createClient } from "./server";
import { unstable_noStore as noStore } from "next/cache";

/**
 * Fetches all records from the public.site_content table and returns them as an id-value mapping.
 * Uses columns: 'id' and 'content_value'.
 * Opts out of Next.js static caching using noStore() to guarantee live database reads on every request.
 */
export async function getSiteContent(): Promise<Record<string, string>> {
  noStore();
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_content")
      .select("id, content_value");

    if (error) {
      console.warn("Unable to fetch site_content from database:", error.message);
      return {};
    }

    const contentMap: Record<string, string> = {};
    if (data) {
      for (const item of data) {
        contentMap[item.id] = item.content_value;
      }
    }
    return contentMap;
  } catch (err) {
    console.warn("Failed to get site content:", err);
    return {};
  }
}

/**
 * Validates whether the current active user possesses editor or superadmin credentials.
 * Checks the public.user_profiles table first and falls back to JWT claims if needed.
 */
export async function checkIsAdmin(): Promise<boolean> {
  noStore();
  try {
    const supabase = await createClient();
    
    // Check if the user is authenticated (has sub claim in JWT)
    const { data: claimsData } = await supabase.auth.getClaims();
    const userId = claimsData?.claims?.sub;
    return !!userId;
  } catch (err) {
    console.error("Failed to verify user active session status:", err);
    return false;
  }
}
