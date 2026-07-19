import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import clinic1 from "@/assets/clinic-1.jpg";
import clinic2 from "@/assets/clinic-2.jpg";
import clinic3 from "@/assets/clinic-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Viva Skin Clinic Surat | Dr. Akash Satasiya" },
      { name: "description", content: "Viva Skin Clinic is a comprehensive skin, hair, laser, aesthetic and wellness clinic in Surat, founded by Dr. Akash Satasiya. Evidence-based, personalized care." },
      { property: "og:title", content: "About Viva Skin Clinic Surat" },
      { property: "og:url", content: "https://vivaskincare.in/about" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/about" }],
  }),
  component: () => (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary">About Viva Skin Clinic</h1>
          <p className="mt-4 text-muted-foreground">A premium center for Dermatology, Cosmetology, Aesthetic Medicine, Hair Restoration, Laser Treatments and Medical Weight Loss &amp; Wellness in Surat.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img src={clinic2} alt="Viva Skin Clinic reception" className="rounded-2xl shadow-elegant w-full h-[420px] object-cover" />
        <div className="space-y-4 text-muted-foreground">
          <p>At Viva Skin Clinic, we combine medical expertise, advanced technology and compassionate care to provide comprehensive solutions for skin health, aesthetic enhancement, hair restoration, weight management and holistic wellness.</p>
          <p>We offer expert diagnosis and treatment for all skin, hair and nail disorders, along with advanced cosmetic and anti-aging procedures using modern technology and internationally accepted protocols.</p>
          <h3 className="text-2xl text-primary font-semibold pt-4">Our Mission</h3>
          <p>To help every patient achieve healthy skin, stronger hair, sustainable weight loss and overall wellness through evidence-based, personalized treatments.</p>
          <h3 className="text-2xl text-primary font-semibold pt-4">Experienced Clinical Team</h3>
          <p>Our clinic is supported by a well-trained and experienced team of therapists and clinical staff who perform procedures under the direct guidance and supervision of Dr. Akash Satasiya, ensuring safety, hygiene and consistent quality care.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 grid sm:grid-cols-3 gap-4">
        {[clinic1, clinic2, clinic3].map((s, i) => <img key={i} src={s} alt={`Clinic ${i+1}`} className="rounded-2xl h-64 w-full object-cover shadow-card" loading="lazy" />)}
      </section>
      <section className="text-center pb-20">
        <Link to="/contact" className="inline-flex rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm">Book Consultation</Link>
      </section>
    </SiteLayout>
  ),
});
