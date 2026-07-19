import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SURAT, AHMEDABAD, CALL_LINK, whatsappLinkFor } from "@/lib/site";
import { Phone, MessageCircle, Navigation, MapPin, Clock, Check } from "lucide-react";

const FAQS = [
  {
    q: "What are Viva Skin Clinic's weekday timings in Surat?",
    a: "Viva Skin Clinic Surat is open Monday through Friday and Saturday for full-time consultations and procedures. To confirm exact hours and availability for a specific day, WhatsApp or call 99786 70270.",
  },
  {
    q: "Do I need an appointment at the Surat clinic?",
    a: "Yes, an appointment is recommended to minimise wait times. You can book via phone, WhatsApp, or the contact form on this website. Walk-ins are accommodated subject to availability.",
  },
  {
    q: "What services are available at Viva Skin Clinic Surat?",
    a: "The Surat center offers dermatology, skin treatments, hair treatments, nail disorders, laser procedures, PRP, GFC, Hydra Facial, Botox, fillers, hair restoration, cosmetic dermatology, medical weight loss, wellness programs, and homeopathic care with Dr. Hiren Sevani.",
  },
];

export const Route = createFileRoute("/locations/surat")({
  head: () => ({
    meta: [
      { title: "Skin Clinic Katargam Surat | Viva Skin Clinic" },
      { name: "description", content: "Viva Skin Clinic Surat — full-time dermatology, hair restoration, laser & aesthetic medicine at V Plazza, Katargam. Dr. Akash Satasiya. Weekdays & Saturday." },
      { property: "og:title", content: "Skin Clinic Katargam Surat | Viva Skin Clinic" },
      { property: "og:url", content: "https://vivaskincare.in/locations/surat" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/locations/surat" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "MedicalClinic",
          name: "Viva Skin Clinic — Surat",
          url: "https://vivaskincare.in/locations/surat",
          telephone: "+91-9978670270",
          address: {
            "@type": "PostalAddress",
            streetAddress: "104-1st floor, V PLAZZA Building, Opp. Laxmi Enclave, Nr. Gajera School, Katargam",
            addressLocality: "Surat", addressRegion: "Gujarat", postalCode: "395004", addressCountry: "IN",
          },
          medicalSpecialty: ["Dermatology", "CosmeticDermatology"],
          openingHours: "Mo-Sa 10:00-20:00",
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

      {/* About the Katargam location */}
      <section className="bg-secondary/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
          <h2 className="text-2xl md:text-3xl font-semibold text-primary">
            About Our Katargam, Surat Clinic
          </h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>
              Viva Skin Clinic is located on the 1st floor of V Plazza Building, Katargam — one of Surat's
              most accessible and well-connected areas. The clinic is situated opposite Laxmi Enclave
              and near Gajera School, making it easy to find whether you're travelling by auto-rickshaw,
              two-wheeler or car. Street parking is available directly outside the building, and the
              landmark is well-known to local drivers.
            </p>
            <p>
              Katargam is a central residential and commercial hub in Surat, and the clinic's weekday
              availability makes it convenient for working professionals and families alike. Patients
              from across Surat — including Varachha, Udhna, Adajan and City Light — regularly visit
              for weekday consultations. If you're looking for the <strong>best skin clinic in Katargam</strong>,
              Viva Skin Clinic offers a full spectrum of dermatology and aesthetic services under
              one roof.
            </p>
            <p>
              As a <strong>dermatologist in Surat available on weekdays</strong>, Dr. Akash Satasiya
              provides evidence-based care for every skin and hair concern — from acne and pigmentation
              to hair fall, hair restoration, laser treatments and medical weight loss. The clinic
              uses advanced technology for procedures including PRP, GFC, Hydra Facial, laser hair
              removal, Q-switch laser, and more.
            </p>
            <p>
              For patients seeking <strong>hair fall treatment in Surat</strong>, the clinic offers
              comprehensive diagnosis — blood work analysis, scalp assessment, PRP and GFC therapy —
              all managed by Dr. Akash Satasiya with personalised treatment plans tailored to each
              patient's condition and goals. Homeopathic consultation with Dr. Hiren Sevani (BHMS,
              SCPH+) is also available at the Surat center for patients preferring a holistic approach
              to skin, hair and chronic health conditions.
            </p>
            <p>
              Whether you are visiting for a routine skin check, a specific aesthetic procedure, or
              a long-term wellness program, the Surat clinic operates as a complete center of
              excellence — with a trained support team, hygienic environment, and all procedures
              performed under direct doctor supervision.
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
            Visiting from Ahmedabad? Our <Link to="/locations/ahmedabad" className="text-primary underline">Ahmedabad OPD</Link> offers
            Skin & Hair consultation twice a month on Sunday. Address: {AHMEDABAD.address}.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
