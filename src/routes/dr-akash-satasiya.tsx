import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import doctor from "@/assets/doctor.jpg";

export const Route = createFileRoute("/dr-akash-satasiya")({
  head: () => ({
    meta: [
      { title: "Dr. Akash Satasiya | Viva Skin Clinic Surat" },
      { name: "description", content: "Dr. Akash Satasiya — BHMS, Aesthetic Medicine & Hair Restoration. Full-time at Viva Skin Clinic Surat; Skin & Hair OPD in Ahmedabad twice a month on Sunday." },
      { property: "og:title", content: "Dr. Akash Satasiya | Viva Skin Clinic Surat" },
      { property: "og:image", content: "https://vivaskincare.in/og-image.jpg" },
      { property: "og:url", content: "https://vivaskincare.in/dr-akash-satasiya" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/dr-akash-satasiya" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Physician",
        name: "Dr. Akash Satasiya", medicalSpecialty: ["Dermatology", "CosmeticDermatology"],
        worksFor: { "@type": "MedicalClinic", name: "Viva Skin Clinic" },
        telephone: "+91-9978670270",
      }),
    }],
  }),
  component: () => (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img src={doctor} alt="Dr. Akash Satasiya" className="rounded-3xl shadow-elegant w-full h-[520px] object-cover" />
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold text-primary">Dr. Akash Satasiya</h1>
          <p className="mt-2 text-muted-foreground">BHMS • Aesthetic Medicine Practitioner • Founder, Viva Skin Clinic</p>
          <p className="mt-5 text-muted-foreground">Dr. Akash Satasiya is a BHMS-qualified physician and aesthetic medicine practitioner with advanced training in Clinical Cosmetology, Facial Aesthetics, Hair Restoration, Weight Loss Management and Wellness Medicine.</p>
          <p className="mt-3 text-muted-foreground">His approach combines evidence-based medicine with personalized treatment plans to help patients achieve healthy skin, confident hair, sustainable weight loss and overall well-being.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["BHMS","Clinical Cosmetology","Hair Restoration","Facial Aesthetics","Weight Loss","Wellness"].map(b=> <span key={b} className="rounded-full bg-secondary text-secondary-foreground text-xs px-3 py-1">{b}</span>)}
          </div>
          <Link to="/contact" className="mt-6 inline-flex rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm">Book Consultation</Link>
        </div>
      </section>
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
            <h3 className="text-xl font-semibold text-primary">Doctor Availability</h3>
            <ul className="mt-3 text-sm text-muted-foreground space-y-3">
              <li>
                <strong className="text-primary">Surat Center:</strong> Full-time consultation and procedures
                — all skin, hair, laser, aesthetic, weight loss and wellness services.
              </li>
              <li>
                <strong className="text-primary">Ahmedabad Center:</strong> Skin & Hair OPD only,
                available twice a month on Sunday at 19 Rajmandir Residency, New Nikol.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
            <h3 className="text-xl font-semibold text-primary">Homeopathic OPD (Surat)</h3>
            <p className="mt-3 text-sm text-muted-foreground">Homeopathic consultation at our Surat clinic with Dr. Hiren Sevani (BHMS, SCPH & SCPH+) — special interest in infertility, hormonal, women's health, sexual medicine, allergic disorders and chronic skin conditions.</p>
            <Link to="/dr-hiren-sevani" className="mt-4 inline-flex rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs">View Dr. Hiren Sevani</Link>
          </div>

        </div>
      </section>
    </SiteLayout>
  ),
});
