import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Preloader } from "@/components/Preloader";
import { CATEGORIES } from "@/lib/services-data";
import { SITE, CALL_LINK, WHATSAPP_LINK, LOCATIONS } from "@/lib/site";
import { LocationCard } from "@/components/LocationCard";
import doctor from "@/assets/doctor_akash.png";
import doctorAkashCard from "@/assets/dr-akash-card.jpg";
import doctorHirenCard from "@/assets/dr-hiren-card.jpg";


import clinic1 from "@/assets/clinic-1.jpg";
import clinic2 from "@/assets/clinic-2.jpg";
import clinic3 from "@/assets/clinic-3.jpg";
import result1 from "@/assets/result-1.jpg";
import result2 from "@/assets/result-2.jpg";
import result3 from "@/assets/result-3.jpg";
import result4 from "@/assets/result-4.jpg";
import result5 from "@/assets/result-5.jpg";
import {
  Sparkles, Scissors, Zap, Droplets, HeartPulse, Stethoscope,
  ShieldCheck, Award, Microscope, Leaf, Phone, MessageCircle, ArrowRight, Star, Flower2,
} from "lucide-react";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Best Skin Clinic in Surat | Viva Skin Clinic" },
      { name: "description", content: "Viva Skin Clinic offers full-time skin, hair, laser & wellness care in Surat, with Skin & Hair OPD in Ahmedabad twice a month on Sunday. Dr. Akash Satasiya." },
      { property: "og:title", content: "Best Skin Clinic in Surat | Viva Skin Clinic" },
      { property: "og:description", content: "Premium skin, hair, laser & wellness clinic in Surat. Book a consultation with Dr. Akash Satasiya." },
      { property: "og:url", content: "https://vivaskincare.in/" },
      { property: "og:image", content: "https://vivaskincare.in/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/" }],
  }),
  component: Home,
});

const ICONS = [Stethoscope, Sparkles, Scissors, Zap, Droplets, HeartPulse];

function Home() {
  return (
    <>
      <Preloader />
      <SiteLayout>
        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-hero">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-10 items-center">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-medium text-primary">
                <Sparkles className="h-3.5 w-3.5" /> Premium Skin • Hair • Laser • Wellness
              </span>
              <h1 className="mt-5 text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-balance font-semibold text-primary">
                Advanced Skin, Hair, Laser &amp; Wellness Care in Surat
              </h1>
              <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-xl">
                Personalized dermatology, aesthetic medicine, hair restoration, laser treatments and medical weight loss programs under the guidance of Dr. Akash Satasiya.
              </p>
              <p className="mt-4 text-sm text-foreground/70">Evidence-based treatments • Natural-looking results • Personalized care</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium shadow-elegant hover:opacity-95">
                  Book Consultation <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-6 py-3 text-sm font-medium text-primary">
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Dermatology", "Hair Restoration", "Laser", "Weight Loss", "Personalized Care"].map((b) => (
                  <span key={b} className="text-xs rounded-full bg-card border border-border px-3 py-1 text-foreground/75">{b}</span>
                ))}
              </div>
            </div>
            <div className="relative animate-fade-up">
              <div className="absolute -inset-6 bg-gradient-plum opacity-20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-border bg-card">
                <img src={doctor} alt="Dr. Akash Satasiya at Viva Skin Clinic" className="w-full h-[520px] object-cover" loading="eager" />
                <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur rounded-2xl p-4 border border-border">
                  <p className="text-sm font-semibold text-primary">Dr. Akash Satasiya</p>
                  <p className="text-xs text-muted-foreground">Aesthetic medicine, skin glow, hair restoration, wellness and weight loss</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK SERVICES */}
        <Section title="Our Core Services" subtitle="Comprehensive care under one roof">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.slice(0, 6).map((c, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Link key={c.slug} to="/services/$slug" params={{ slug: c.slug }} className="group rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-elegant transition">
                  <div className="h-11 w-11 rounded-xl bg-secondary text-primary flex items-center justify-center"><Icon className="h-5 w-5" /></div>
                  <h3 className="mt-4 text-xl font-semibold text-primary">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{c.intro}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">Explore Service <ArrowRight className="h-4 w-4" /></span>
                </Link>
              );
            })}
          </div>
          {/* Homeopathy highlight card */}
          <div className="mt-6">
            <Link to="/services/$slug" params={{ slug: "homeopathy" }} className="group block rounded-2xl bg-gradient-plum text-primary-foreground p-6 md:p-8 shadow-elegant">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-background/15 flex items-center justify-center"><Flower2 className="h-6 w-6" /></div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold">Homeopathic Care — New at Surat</h3>
                    <p className="mt-1 text-sm opacity-90 max-w-2xl">Personalized, root-cause homeopathy for sexual medicine, hormonal, mental, lifestyle and chronic disorders under Dr. Hiren Sevani (BHMS). Available only at Surat clinic.</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all">Explore Homeopathy <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          </div>
        </Section>

        {/* CENTER OF EXCELLENCE */}
        <section className="bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
            <SectionHead title="Our Center of Excellence" subtitle="Signature Programs at Viva Skin Clinic" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Skin Glow", icon: Sparkles, slug: "skin-rejuvenation" },
                { label: "Acne Mark Removal", icon: Droplets, slug: "acne-scar-treatment-surat" },
                { label: "Pigmentation Removal", icon: Star, slug: "pigmentation-melasma-treatment-surat" },
                { label: "Hair Growth", icon: HeartPulse, slug: "hair-fall-treatment-surat" },
                { label: "Hair Restoration", icon: Scissors, slug: "hair-restoration" },
              ].map(({ label, icon: Icon, slug }) => (
                <Link key={label} to="/services/$slug" params={{ slug }} className="group rounded-2xl bg-card border border-border p-5 shadow-card hover:shadow-elegant transition text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-gradient-plum text-primary-foreground flex items-center justify-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-3 font-semibold text-primary text-sm">{label}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground group-hover:text-primary">Learn more <ArrowRight className="h-3 w-3" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
            <div className="grid grid-cols-2 gap-3">
              <img src={clinic2} alt="Viva Skin Clinic interior" className="rounded-2xl h-72 w-full object-cover shadow-card" loading="lazy" />
              <img src={clinic1} alt="Consultation room" className="rounded-2xl h-72 w-full object-cover shadow-card mt-8" loading="lazy" />
            </div>
            <div>
              <p className="text-sm font-medium text-primary uppercase tracking-wider">About the Clinic</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-primary">A premium center for skin, hair, laser &amp; wellness in Surat</h2>
              <p className="mt-4 text-muted-foreground">{`Viva Skin Clinic is a comprehensive center for Dermatology, Cosmetology, Aesthetic Medicine, Hair Restoration, Laser Treatments, Homeopathic Care and Medical Weight Loss & Wellness in Surat. Every treatment plan is personalized and rooted in evidence-based medicine.`}</p>
              <Link to="/about" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm">Know More About Us <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        {/* DOCTORS */}
        <Section title="Meet Our Doctors" subtitle="Qualified • Experienced • Patient-centered">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Dr. Akash */}
            <div className="rounded-3xl bg-card border border-border shadow-card overflow-hidden flex flex-col">
              <div className="w-full aspect-[4/5] sm:aspect-[5/6] md:aspect-[4/5] bg-secondary/40 overflow-hidden">
                <img
                  src={doctorAkashCard}
                  alt="Dr. Akash Satasiya"
                  className="w-full h-full object-cover object-[center_20%]"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold rounded-full bg-primary text-primary-foreground px-2.5 py-1">Surat • Ahmedabad OPD</span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold rounded-full bg-secondary text-secondary-foreground px-2.5 py-1">Skin • Hair • Laser • Aesthetic</span>
                </div>
                <h3 className="text-xl font-semibold text-primary">Dr. Akash Satasiya</h3>
                <p className="text-sm text-muted-foreground">BHMS • Aesthetic Medicine • Hair Restoration • Wellness</p>
                <p className="mt-3 text-sm text-muted-foreground flex-1">Founder of Viva Skin Clinic. Specializes in dermatology, cosmetology, hair restoration, lasers, aesthetic medicine and medical weight loss.</p>
                <div className="mt-4 flex gap-2">
                  <Link to="/dr-akash-satasiya" className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs">View Profile</Link>
                  <Link to="/contact" className="rounded-full bg-card border border-border px-4 py-2 text-xs text-primary">Book</Link>
                </div>
              </div>
            </div>
            {/* Dr. Hiren */}
            <div className="rounded-3xl bg-card border border-border shadow-card overflow-hidden flex flex-col">
              <div className="w-full aspect-[4/5] sm:aspect-[5/6] md:aspect-[4/5] bg-secondary/40 overflow-hidden">
                <img
                  src={doctorHirenCard}
                  alt="Dr. Hiren Sevani — Homeopathic Physician"
                  className="w-full h-full object-cover object-[center_25%]"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold rounded-full bg-accent text-accent-foreground px-2.5 py-1">Surat Clinic Only</span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold rounded-full bg-secondary text-secondary-foreground px-2.5 py-1">Homeopathy</span>
                </div>
                <h3 className="text-xl font-semibold text-primary">Dr. Hiren Sevani</h3>
                <p className="text-sm text-muted-foreground">BHMS (2022) • SCPH & SCPH+ Fellowship • Homeopathic Physician</p>
                <p className="mt-3 text-sm text-muted-foreground flex-1">Personalized homeopathic care for infertility, hormonal disorders, women's health, sexual medicine, allergic conditions and chronic skin conditions — focused on root-cause treatment.</p>
                <div className="mt-4 flex gap-2">
                  <Link to="/dr-hiren-sevani" className="rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs">View Profile</Link>
                  <Link to="/contact" className="rounded-full bg-card border border-border px-4 py-2 text-xs text-primary">Book</Link>
                </div>
              </div>
            </div>
          </div>
        </Section>



        {/* RESULTS */}
        <section className="bg-gradient-hero">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
            <SectionHead title="Real Results. Personalized Care." subtitle="Before & After at Viva Skin Clinic" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[result1, result2, result3, result4, result5].map((src, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-card bg-card border border-border">
                  <img src={src} alt={`Patient result ${i + 1} at Viva Skin Clinic`} className="w-full h-64 object-cover" loading="lazy" />
                </div>
              ))}
              <Link to="/results" className="rounded-2xl flex items-center justify-center bg-primary text-primary-foreground p-8 text-center shadow-elegant">
                <span className="font-medium">View More Results <ArrowRight className="inline h-4 w-4 ml-1" /></span>
              </Link>
            </div>
            <p className="mt-6 text-xs text-muted-foreground text-center">Results may vary from person to person. Consultation is required to understand the right treatment plan.</p>
          </div>
        </section>

        {/* WHY */}
        <Section title="Why Choose Viva Skin Clinic" subtitle="Premium medical care, premium results">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              [ShieldCheck, "Evidence-based treatments"],
              [Microscope, "Advanced technology"],
              [Award, "Doctor-guided procedures"],
              [Leaf, "Natural-looking results"],
              [Stethoscope, "Personalized diagnosis"],
              [Sparkles, "Hygienic environment"],
              [HeartPulse, "Wellness under one roof"],
              [Droplets, "Customized skincare"],
            ].map(([Icon, label], i) => (
              <div key={i} className="rounded-2xl bg-card border border-border p-5 shadow-card">
                <Icon className="h-6 w-6 text-primary" />
                <p className="mt-3 font-medium">{label as string}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* CLINIC GALLERY */}
        <section className="bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
            <SectionHead title="Modern, Hygienic &amp; Comfortable" subtitle="Our Clinic Environment" />
            <div className="grid sm:grid-cols-3 gap-4">
              {[clinic1, clinic2, clinic3].map((src, i) => (
                <img key={i} src={src} alt={`Viva Skin Clinic interior ${i + 1}`} className="rounded-2xl h-72 w-full object-cover shadow-card" loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
          <div className="rounded-3xl bg-gradient-plum text-primary-foreground p-8 md:p-14 text-center shadow-elegant">
            <h2 className="text-3xl md:text-4xl font-semibold">Ready to start your skin, hair or wellness journey?</h2>
            <p className="mt-3 opacity-90">Talk to Dr. Akash Satasiya — personalized care, evidence-based treatments.</p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center">
              <a href={CALL_LINK} className="inline-flex items-center gap-2 rounded-full bg-background text-primary px-6 py-3 text-sm font-medium"><Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}</a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent text-accent-foreground px-6 py-3 text-sm font-medium"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-medium">Book Consultation</Link>
            </div>
          </div>
        </section>

        {/* LOCATIONS */}
        <Section title="Our Clinic Locations" subtitle="Surat • Ahmedabad">
          <div className="grid md:grid-cols-2 gap-6">
            {LOCATIONS.map((loc) => (
              <LocationCard key={loc.key} location={loc} highlight={loc.key === "surat"} />
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-secondary/40 border border-border p-5 text-sm text-foreground/80">
            <p>
              <strong className="text-primary">Doctor Availability:</strong> Dr. Akash Satasiya is available
              full-time at the Surat center for consultation and procedures, and at the Ahmedabad center
              for Skin & Hair OPD only — twice a month on Sunday.
            </p>
          </div>
        </Section>
      </SiteLayout>
    </>
  );
}

function SectionHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      {subtitle && <p className="text-xs font-semibold tracking-widest uppercase text-primary/70">{subtitle}</p>}
      <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-primary text-balance" dangerouslySetInnerHTML={{ __html: title }} />
    </div>
  );
}
function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
      <SectionHead title={title} subtitle={subtitle} />
      {children}
    </section>
  );
}
