import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SURAT, AHMEDABAD, CALL_LINK, whatsappLinkFor } from "@/lib/site";
import { Phone, MessageCircle, Navigation, MapPin, Clock, Check, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/locations/ahmedabad")({
  head: () => ({
    meta: [
      { title: "Viva Skin Clinic Ahmedabad OPD | Skin & Hair OPD in New Nikol, Ahmedabad" },
      { name: "description", content: "Viva Skin Clinic Ahmedabad OPD — Skin & Hair consultation in New Nikol, Ahmedabad. Available twice a month on Sunday with Dr. Akash Satasiya. Address: 19 Rajmandir Residency, Near VIP School." },
      { property: "og:title", content: "Viva Skin Clinic — Ahmedabad OPD" },
      { property: "og:url", content: "/locations/ahmedabad" },
    ],
    links: [{ rel: "canonical", href: "/locations/ahmedabad" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context":"https://schema.org","@type":"MedicalClinic",
        name: "Viva Skin Clinic — Ahmedabad OPD",
        description: "Skin & Hair OPD only, twice a month on Sunday.",
        telephone: "+91-9978670270",
        address: {
          "@type":"PostalAddress",
          streetAddress: "19, Rajmandir Residency, Near VIP School, New Nikol",
          addressLocality: "Ahmedabad", addressRegion: "Gujarat", postalCode: "382350", addressCountry: "IN",
        },
        medicalSpecialty: ["Dermatology"],
      }),
    }],
  }),
  component: AhmedabadPage,
});

const SERVICES = [
  "Skin consultation", "Hair consultation", "Skin OPD", "Hair OPD",
  "Acne consultation", "Pigmentation consultation", "Hair fall consultation",
  "Dandruff/scalp consultation", "Basic skin and hair diagnosis",
];

function AhmedabadPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-xs uppercase tracking-widest text-primary/70 inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" /> Viva Skin Clinic • Ahmedabad OPD
          </p>
          <h1 className="mt-3 text-3xl md:text-5xl font-semibold text-primary text-balance">
            Skin & Hair OPD in New Nikol, Ahmedabad
          </h1>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            Ahmedabad center currently offers <strong>Skin & Hair OPD only</strong>, available
            twice a month on Sunday with Dr. Akash Satasiya. Advanced laser, aesthetic and weight
            loss procedures are available at our Surat center.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={CALL_LINK} className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm inline-flex items-center gap-2"><Phone className="h-4 w-4"/> Call Now</a>
            <a href={whatsappLinkFor("ahmedabad")} target="_blank" rel="noreferrer" className="rounded-full bg-accent text-accent-foreground px-5 py-2.5 text-sm inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/> WhatsApp Ahmedabad</a>
            <a href={AHMEDABAD.mapsUrl} target="_blank" rel="noreferrer" className="rounded-full bg-card border border-border text-primary px-5 py-2.5 text-sm inline-flex items-center gap-2"><Navigation className="h-4 w-4"/> Get Directions</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-card border border-border p-6 shadow-card space-y-3">
          <h2 className="text-xl font-semibold text-primary">Address & Availability</h2>
          <p className="text-sm flex items-start gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />{AHMEDABAD.address}</p>
          <p className="text-sm flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />Available twice a month on Sunday.</p>
          <iframe title="Ahmedabad map" src={AHMEDABAD.mapsEmbed} className="w-full h-64 rounded-xl border border-border" loading="lazy" />
        </div>
        <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
          <h2 className="text-xl font-semibold text-primary">Available OPD Services</h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-muted-foreground">
            {SERVICES.map((s) => (
              <li key={s} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{s}</li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl bg-secondary/40 border border-border p-3 text-xs text-foreground/80 flex gap-2">
            <AlertCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <span>Procedures like laser, botox, fillers, weight loss and tattoo removal are not performed at Ahmedabad. Patients will be guided to the <Link to="/locations/surat" className="text-primary underline">Surat center</Link> after OPD consultation.</span>
          </div>
          <Link to="/contact" className="mt-5 inline-flex rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm">Book Ahmedabad OPD</Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-16">
        <div className="rounded-2xl bg-secondary/40 border border-border p-6 text-sm">
          <p>
            For full-service treatment, visit our <Link to="/locations/surat" className="text-primary underline">Surat center</Link>.
            Address: {SURAT.address}.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
