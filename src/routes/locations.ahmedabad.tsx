import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SURAT, AHMEDABAD, CALL_LINK, whatsappLinkFor } from "@/lib/site";
import { Phone, MessageCircle, Navigation, MapPin, Clock, Check, AlertCircle } from "lucide-react";

const FAQS = [
  {
    q: "Which Sundays is the Ahmedabad OPD open?",
    a: "The Ahmedabad OPD runs twice a month on Sunday. To find out the next available Sunday and confirm your slot, WhatsApp 94083 25293 or call 99786 70270. Booking in advance is recommended as slots fill quickly.",
  },
  {
    q: "What happens after my Ahmedabad OPD consultation?",
    a: "Dr. Akash Satasiya will assess your skin or hair concern at the Ahmedabad OPD and provide a diagnosis with a treatment plan. If procedures such as laser, PRP, GFC, Botox, fillers or other advanced treatments are recommended, you will be guided to our Surat center where the full course of treatment is available.",
  },
  {
    q: "What skin and hair concerns can be addressed at the Ahmedabad OPD?",
    a: "The Ahmedabad OPD covers consultations for acne, pigmentation, melasma, hair fall, dandruff, scalp conditions, general skin concerns and basic skin & hair diagnosis. All procedures and advanced treatments are performed at the Surat center.",
  },
];

export const Route = createFileRoute("/locations/ahmedabad")({
  head: () => ({
    meta: [
      { title: "Skin OPD New Nikol Ahmedabad | Viva Skin Clinic" },
      { name: "description", content: "Viva Skin Clinic Ahmedabad OPD — Skin & Hair consultation in New Nikol. Available twice a month on Sunday with Dr. Akash Satasiya. 19 Rajmandir Residency, Near VIP School." },
      { property: "og:title", content: "Skin & Hair OPD Ahmedabad | Viva Skin Clinic" },
      { property: "og:url", content: "https://vivaskincare.in/locations/ahmedabad" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/locations/ahmedabad" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "MedicalClinic",
          name: "Viva Skin Clinic — Ahmedabad OPD",
          url: "https://vivaskincare.in/locations/ahmedabad",
          description: "Skin & Hair OPD only. Available twice a month on Sunday. Full treatments available at Surat center.",
          telephone: "+91-9978670270",
          address: {
            "@type": "PostalAddress",
            streetAddress: "19, Rajmandir Residency, Near VIP School, New Nikol",
            addressLocality: "Ahmedabad", addressRegion: "Gujarat", postalCode: "382350", addressCountry: "IN",
          },
          medicalSpecialty: ["Dermatology"],
          openingHoursSpecification: [
            { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "10:00", closes: "14:00" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question", name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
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

      {/* About the New Nikol OPD location */}
      <section className="bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary">
            About the Ahmedabad OPD — New Nikol
          </h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>
              Viva Skin Clinic's Ahmedabad OPD is held at 19 Rajmandir Residency, Near VIP School,
              New Nikol — a well-connected residential locality in the eastern part of Ahmedabad.
              New Nikol is easily accessible from Nikol, Vastral, Naroda and CTM, and is a short
              auto-rickshaw or cab ride from most parts of east and central Ahmedabad.
              The Rajmandir Residency landmark is known to local drivers.
            </p>
            <p>
              This <strong>skin OPD in New Nikol</strong> was set up specifically for Ahmedabad-based
              patients who want to consult Dr. Akash Satasiya without travelling to Surat. It operates
              as a consultation-only outpost: Dr. Akash Satasiya visits twice a month on Sunday to see
              patients, assess skin and hair concerns, and provide treatment plans. Patients who require
              procedures — laser, PRP, GFC, Botox, fillers, hair restoration or medical weight loss —
              are smoothly referred to the flagship Surat center.
            </p>
            <p>
              If you're searching for a <strong>dermatologist in Ahmedabad on Sunday</strong>, this OPD
              is designed for you. Because appointments are limited to two Sundays per month, booking
              in advance via WhatsApp or phone is strongly recommended. Patients are seen on a scheduled
              basis to ensure each person gets adequate time for a thorough consultation.
            </p>
            <p>
              For Ahmedabad patients with concerns such as acne, pigmentation, melasma, hair fall or
              scalp conditions, the OPD is an ideal starting point. Dr. Akash Satasiya will evaluate
              the condition, explain the diagnosis clearly, and outline the recommended treatment path —
              including which treatments can be managed locally with topical prescriptions and which
              require a procedure-based visit to Surat. This structured approach means patients save
              time, get clarity early, and begin treatment without unnecessary delay.
            </p>
            <p>
              For <strong>hair consultation in Ahmedabad</strong>, the OPD covers assessment of hair
              fall patterns, scalp health, and treatment planning for conditions like androgenetic
              alopecia, telogen effluvium, and dandruff. PRP and GFC therapy for hair restoration are
              available at the Surat center following OPD evaluation.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-semibold text-primary text-center">Frequently Asked Questions</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-xl bg-card border border-border p-4">
              <summary className="cursor-pointer font-medium text-primary">{f.q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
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
