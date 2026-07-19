import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SURAT, AHMEDABAD, CALL_LINK, whatsappLinkFor } from "@/lib/site";
import { Phone, MessageCircle, Navigation, MapPin, Clock, Check } from "lucide-react";

export const Route = createFileRoute("/locations/surat")({
  head: () => ({
    meta: [
      { title: "Viva Skin Clinic Surat | Skin, Hair, Laser & Aesthetic Clinic in Katargam" },
      { name: "description", content: "Viva Skin Clinic, Surat — full-time dermatology, cosmetology, hair restoration, laser, aesthetic medicine and medical weight loss at V Plazza, Katargam. Dr. Akash Satasiya." },
      { property: "og:title", content: "Viva Skin Clinic — Surat Center" },
      { property: "og:url", content: "/locations/surat" },
    ],
    links: [{ rel: "canonical", href: "/locations/surat" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context":"https://schema.org","@type":"MedicalClinic",
        name: "Viva Skin Clinic — Surat",
        telephone: "+91-9978670270",
        address: {
          "@type":"PostalAddress",
          streetAddress: "104-1st floor, V PLAZZA Building, Opp. Laxmi Enclave, Nr. Gajera School, Katargam",
          addressLocality: "Surat", addressRegion: "Gujarat", postalCode: "395004", addressCountry: "IN",
        },
        medicalSpecialty: ["Dermatology","CosmeticDermatology"],
        openingHours: "Mo-Sa 10:00-20:00",
      }),
    }],
  }),
  component: SuratPage,
});

const SERVICES = [
  "Dermatology", "Skin treatments", "Hair treatments", "Nail disorders",
  "Cosmetic dermatology", "Aesthetic procedures", "Laser treatments",
  "Hair restoration", "PRP", "GFC", "Hydra Facial", "Weight loss & wellness",
];

function SuratPage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-xs uppercase tracking-widest text-primary/70 inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" /> Viva Skin Clinic • Surat Center
          </p>
          <h1 className="mt-3 text-3xl md:text-5xl font-semibold text-primary text-balance">
            Skin, Hair, Laser & Aesthetic Clinic in Surat
          </h1>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            Our flagship Surat center provides full-time consultation and procedures under
            Dr. Akash Satasiya — covering dermatology, cosmetology, aesthetic medicine,
            hair restoration, laser treatments and medical weight loss & wellness.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={CALL_LINK} className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm inline-flex items-center gap-2"><Phone className="h-4 w-4"/> Call Now</a>
            <a href={whatsappLinkFor("surat")} target="_blank" rel="noreferrer" className="rounded-full bg-accent text-accent-foreground px-5 py-2.5 text-sm inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/> WhatsApp Surat</a>
            <a href={SURAT.mapsUrl} target="_blank" rel="noreferrer" className="rounded-full bg-card border border-border text-primary px-5 py-2.5 text-sm inline-flex items-center gap-2"><Navigation className="h-4 w-4"/> Get Directions</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-card border border-border p-6 shadow-card space-y-3">
          <h2 className="text-xl font-semibold text-primary">Address & Availability</h2>
          <p className="text-sm flex items-start gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />{SURAT.address}</p>
          <p className="text-sm flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />Full-time consultation and procedures by Dr. Akash Satasiya.</p>
          <iframe title="Surat map" src={SURAT.mapsEmbed} className="w-full h-64 rounded-xl border border-border" loading="lazy" />
        </div>
        <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
          <h2 className="text-xl font-semibold text-primary">Services at Surat</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {SERVICES.map((s) => (
              <li key={s} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{s}</li>
            ))}
          </ul>
          <Link to="/contact" className="mt-5 inline-flex rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm">Book Consultation</Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-16">
        <div className="rounded-2xl bg-secondary/40 border border-border p-6 text-sm">
          <p>
            Visiting from Ahmedabad? Our <Link to="/locations/ahmedabad" className="text-primary underline">Ahmedabad OPD</Link> offers
            Skin & Hair consultation twice a month on Sunday. Address: {AHMEDABAD.address}.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
