import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import doctor from "@/assets/dr-hiren-sevani.jpg";
import { MapPin, Stethoscope, Award, Check } from "lucide-react";

export const Route = createFileRoute("/dr-hiren-sevani")({
  head: () => ({
    meta: [
      { title: "Dr. Hiren Sevani — Homeopathy | Viva Skin Clinic Surat" },
      { name: "description", content: "Dr. Hiren Sevani (BHMS, SCPH+) at Viva Skin Clinic Surat. Homeopathic care for infertility, hormonal disorders, women's health, sexual medicine and chronic skin conditions." },
      { property: "og:title", content: "Dr. Hiren Sevani — Homeopathy | Viva Skin Clinic" },
      { property: "og:image", content: "https://vivaskincare.in/og-image.jpg" },
      { property: "og:url", content: "https://vivaskincare.in/dr-hiren-sevani" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/dr-hiren-sevani" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Physician",
        name: "Dr. Hiren Sevani",
        medicalSpecialty: ["Homeopathy"],
        worksFor: { "@type": "MedicalClinic", name: "Viva Skin Clinic" },
        areaServed: "Surat",
      }),
    }],
  }),
  component: HirenPage,
});

const AREAS = [
  "Infertility Management — Male & Female",
  "Endocrine Disorders",
  "Thyroid Disorders",
  "PCOS / PCOD",
  "Hormonal Imbalances",
  "Irregular Menstrual Cycles",
  "Women's Health Conditions",
  "Adenomyosis",
  "Menstrual Disorders",
  "Male Sexual Health Problems",
  "Allergic Disorders",
  "Skin Diseases",
];

const PHILOSOPHY = [
  "Root-cause diagnosis and treatment",
  "Personalized care plans",
  "Holistic and integrative management",
  "Long-term disease control and prevention",
  "Patient education and lifestyle guidance",
];

function HirenPage() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img src={doctor} alt="Dr. Hiren Sevani — Homeopathic Physician" className="rounded-3xl shadow-elegant w-full h-[520px] object-cover" />
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs">
            <MapPin className="h-3.5 w-3.5" /> Surat Clinic Only • Homeopathy
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-primary">Dr. Hiren Sevani</h1>
          <p className="mt-2 text-muted-foreground">BHMS (2022) • SCPH & SCPH+ Fellowship • Homeopathic Physician</p>
          <p className="mt-5 text-muted-foreground">
            Dr. Hiren Sevani is a dedicated and compassionate homeopathic physician committed to providing
            evidence-based, patient-centered care. He completed his Bachelor of Homeopathic Medicine and
            Surgery (BHMS) in 2022 and has pursued advanced clinical training through the SCPH and SCPH+
            fellowship programs to further strengthen his expertise in managing complex and chronic health conditions.
          </p>
          <p className="mt-3 text-muted-foreground">
            He has a special clinical interest in infertility, endocrine and hormonal disorders, women's health,
            male sexual health, allergic conditions, and skin diseases — focusing on root cause rather than
            symptom suppression, for sustainable, long-term health outcomes.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["BHMS","SCPH Fellowship","SCPH+ Fellowship","Homeopathy","Hormonal Medicine","Sexual Medicine"].map(b=> (
              <span key={b} className="rounded-full bg-secondary text-secondary-foreground text-xs px-3 py-1">{b}</span>
            ))}
          </div>
          <Link to="/contact" className="mt-6 inline-flex rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm">Book Homeopathic Consultation</Link>
        </div>
      </section>

      <section className="bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
            <h2 className="text-xl font-semibold text-primary flex items-center gap-2"><Stethoscope className="h-5 w-5" /> Areas of Special Interest</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {AREAS.map((a) => (
                <li key={a} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{a}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
            <h2 className="text-xl font-semibold text-primary flex items-center gap-2"><Award className="h-5 w-5" /> Clinical Philosophy</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Every patient is unique and requires an individualized treatment plan. Dr. Hiren combines detailed
              case analysis with a holistic therapeutic approach to design personalized strategies tailored to
              each patient's specific needs and health goals.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {PHILOSOPHY.map((p) => (
                <li key={p} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
        <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
          <h2 className="text-xl font-semibold text-primary">Commitment to Patient Care</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Dr. Hiren Sevani is committed to helping patients restore balance, improve quality of life, and
            achieve lasting wellness through ethical, compassionate, and scientifically informed medical care.
            His approach is centered on building trust and delivering treatment plans that are practical,
            effective, and focused on measurable outcomes.
          </p>
          <p className="mt-4 text-xs text-foreground/70">
            <strong>Availability:</strong> Homeopathic consultation is available <strong>only at the Surat clinic</strong>.
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
