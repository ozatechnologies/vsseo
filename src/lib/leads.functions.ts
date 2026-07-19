import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const ADMIN_EMAIL = "adminviva@gmail.com";
const ADMIN_PASSWORD = "viva@123";

export interface LeadInput {
  name: string;
  mobile: string;
  city?: string;
  concern?: string;
  language?: string;
  problem_duration?: string;
  preferred_mode?: string;
  preferred_location?: string;
  source?: string;
  age?: string;
  message?: string;
  chat_summary?: string;
}

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: LeadInput) => d)
  .handler(async ({ data }) => {
    if (!data?.name || !data?.mobile) throw new Error("Name and mobile required");
    const { error } = await supabaseAdmin.from("leads").insert({
      name: data.name.slice(0, 120),
      mobile: data.mobile.slice(0, 20),
      city: data.city?.slice(0, 80) ?? null,
      concern: data.concern?.slice(0, 120) ?? null,
      language: data.language ?? "en",
      problem_duration: data.problem_duration?.slice(0, 80) ?? null,
      preferred_mode: data.preferred_mode?.slice(0, 40) ?? null,
      preferred_location: data.preferred_location?.slice(0, 40) ?? null,
      source: data.source ?? "chatbot",
      age: data.age?.slice(0, 10) ?? null,
      message: data.message?.slice(0, 1000) ?? null,
      chat_summary: data.chat_summary?.slice(0, 2000) ?? null,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const listLeads = createServerFn({ method: "POST" })
  .inputValidator((d: { email: string; password: string }) => d)
  .handler(async ({ data }) => {
    if (data.email !== ADMIN_EMAIL || data.password !== ADMIN_PASSWORD) {
      throw new Error("Invalid credentials");
    }
    const { data: rows, error } = await supabaseAdmin
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) throw new Error(error.message);
    return { leads: rows ?? [] };
  });

export const updateLeadStatus = createServerFn({ method: "POST" })
  .inputValidator((d: { email: string; password: string; id: string; status: string }) => d)
  .handler(async ({ data }) => {
    if (data.email !== ADMIN_EMAIL || data.password !== ADMIN_PASSWORD) {
      throw new Error("Invalid credentials");
    }
    const { error } = await supabaseAdmin
      .from("leads")
      .update({ status: data.status, updated_at: new Date().toISOString() })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
