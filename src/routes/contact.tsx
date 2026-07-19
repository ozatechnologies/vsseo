import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SITE, CALL_LINK, WHATSAPP_LINK, EMAIL_LINK, LOCATIONS, whatsappLinkFor } from "@/lib/site";
import { Phone, MessageCircle, Mail, MapPin, Instagram, Navigation, Clock } from "lucide-react";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Viva Skin Clinic — Surat & Ahmedabad | Book Consultation with Dr. Akash Satasiya" },
      { name: "description", content: "Contact Viva Skin Clinic. Surat: 104, V Plazza, Katargam (full-time). Ahmedabad OPD: 19 Rajmandir Residency, New Nikol (twice a month on Sunday). Call 99786 70270 or WhatsApp 9408325293." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const submit = useServerFn(submitLead);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLoading(true);
    try {
      await submit({ data: {
        name: String(f.get("name") || ""),
        mobile: String(f.get("phone") || ""),
        concern: String(f.get("concern") || ""),
        message: String(f.get("message") || ""),
        preferred_mode: String(f.get("time") || ""),
        preferred_location: String(f.get("location") || ""),
        source: "contact-form",
      }});
      setDone(true);
      toast.success("Thank you! Redirecting you to WhatsApp…");
      (e.target as HTMLFormElement).reset();
      // Redirect to WhatsApp after successful save
      const waUrl = "https://wa.me/919408325293?text=Hello%20!%20i%20want%20to%20book%20my%20consultation";
      setTimeout(() => { window.location.href = waUrl; }, 600);
    } catch (err: any) {
      toast.error(err?.message || "Could not submit");
    } finally { setLoading(false); }
  }


  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary">Book Your Consultation</h1>
          <p className="mt-4 text-muted-foreground">Two locations across Gujarat — Surat (full-time) and Ahmedabad (Skin & Hair OPD, twice a month on Sunday).</p>
        </div>
      </section>

      {/* LOCATION BLOCKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {LOCATIONS.map((loc) => (
            <div key={loc.key} className="rounded-2xl bg-card border border-border shadow-card overflow-hidden flex flex-col">
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-primary/70">Viva Skin Clinic</p>
                    <h2 className="mt-1 text-2xl font-semibold text-primary">{loc.city} Center</h2>
                  </div>
                  <span className={`text-[10px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1 ${loc.key === "surat" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
                    {loc.shortLabel}
                  </span>
                </div>
                <p className="mt-4 text-sm flex items-start gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />{loc.address}</p>
                <p className="mt-2 text-sm flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />{loc.availability}</p>
                <p className="mt-2 text-xs text-muted-foreground italic">Services: {loc.services}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={CALL_LINK} className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs"><Phone className="h-3.5 w-3.5" /> Call Now</a>
                  <a href={whatsappLinkFor(loc.key)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-4 py-2 text-xs"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                  <a href={loc.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border text-primary px-4 py-2 text-xs"><Navigation className="h-3.5 w-3.5" /> Get Directions</a>
                </div>
              </div>
              <iframe title={`${loc.city} map`} src={loc.mapsEmbed} className="w-full h-56 border-t border-border" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-card border border-border p-6 shadow-card space-y-3">
          <h2 className="text-xl font-semibold text-primary">Reach Us Directly</h2>
          <a href={CALL_LINK} className="flex gap-3 items-center text-primary"><Phone className="h-5 w-5"/>{SITE.phoneDisplay}</a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex gap-3 items-center text-primary"><MessageCircle className="h-5 w-5"/>WhatsApp {SITE.whatsappDisplay}</a>
          <a href={EMAIL_LINK} className="flex gap-3 items-center text-primary"><Mail className="h-5 w-5"/>{SITE.email}</a>
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="flex gap-3 items-center text-primary"><Instagram className="h-5 w-5"/>@viva_skin_clinic</a>
          <p className="text-xs text-muted-foreground pt-2 border-t border-border">
            For advanced laser, aesthetic, weight loss and procedural treatments, please visit the
            Surat center. Ahmedabad OPD is suitable for Skin & Hair consultation only.
          </p>
        </div>
        <form onSubmit={onSubmit} className="rounded-2xl bg-card border border-border p-6 shadow-card space-y-3">
          <h2 className="text-xl font-semibold text-primary">Send us a message</h2>
          <input name="name" required placeholder="Full Name" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <input name="phone" required placeholder="Phone Number" inputMode="tel" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <select name="location" required defaultValue="" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm">
            <option value="" disabled>Preferred clinic location</option>
            <option value="Surat">Surat Center (Full-time)</option>
            <option value="Ahmedabad">Ahmedabad OPD (Skin & Hair only)</option>
          </select>
          <input name="concern" placeholder="Concern (e.g. Acne, Hair Fall, Laser)" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <textarea name="message" placeholder="Tell us a little about your concern" rows={4} className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <input name="time" placeholder="Preferred time / mode" className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm" />
          <button disabled={loading} className="w-full rounded-full bg-primary text-primary-foreground py-3 text-sm font-medium">
            {loading ? "Sending…" : done ? "Thank you!" : "Book Consultation"}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}
