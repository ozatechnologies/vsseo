// Server-side Supabase client with service role key - bypasses RLS.
// Use this for admin operations in server functions and server routes only.

import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

function getEnv(name: string) {
  const fromProcess =
    typeof process !== "undefined" ? process.env?.[name] : undefined;

  const fromImportMeta =
    typeof import.meta !== "undefined"
      ? (import.meta as any).env?.[name]
      : undefined;

  return fromProcess || fromImportMeta;
}

function createSupabaseAdminClient() {
  const SUPABASE_URL =
    getEnv("SUPABASE_URL") ||
    getEnv("VITE_SUPABASE_URL");

  const SUPABASE_SERVICE_ROLE_KEY =
    getEnv("SUPABASE_SERVICE_ROLE_KEY") ||
    getEnv("VITE_SUPABASE_SERVICE_ROLE_KEY");

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    const missing = [
      ...(!SUPABASE_URL ? ["SUPABASE_URL"] : []),
      ...(!SUPABASE_SERVICE_ROLE_KEY ? ["SUPABASE_SERVICE_ROLE_KEY"] : []),
    ];

    const availableEnv = {
      has_SUPABASE_URL: Boolean(getEnv("SUPABASE_URL")),
      has_VITE_SUPABASE_URL: Boolean(getEnv("VITE_SUPABASE_URL")),
      has_SUPABASE_SERVICE_ROLE_KEY: Boolean(getEnv("SUPABASE_SERVICE_ROLE_KEY")),
      has_VITE_SUPABASE_SERVICE_ROLE_KEY: Boolean(getEnv("VITE_SUPABASE_SERVICE_ROLE_KEY")),
    };

    console.error("[Supabase Env Debug]", availableEnv);

    throw new Error(
      `Missing Supabase environment variable(s): ${missing.join(
        ", "
      )}. Add them in Cloudflare Variables and Secrets, then redeploy.`
    );
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

let _supabaseAdmin: ReturnType<typeof createSupabaseAdminClient> | undefined;

export const supabaseAdmin = new Proxy(
  {} as ReturnType<typeof createSupabaseAdminClient>,
  {
    get(_, prop, receiver) {
      if (!_supabaseAdmin) _supabaseAdmin = createSupabaseAdminClient();
      return Reflect.get(_supabaseAdmin, prop, receiver);
    },
  }
);