import { supabase } from "@/integrations/supabase/client";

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

export async function submitLead(data: LeadInput) {
  if (!data?.name || !data?.mobile) throw new Error("Name and mobile required");
  const { error } = await supabase.from("leads").insert({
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
}
