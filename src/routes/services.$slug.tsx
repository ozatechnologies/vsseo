import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { findService, CATEGORIES } from "@/lib/services-data";
import { ArrowRight, Check, Phone, MessageCircle, MapPin } from "lucide-react";
import { CALL_LINK, WHATSAPP_LINK } from "@/lib/site";

const OPD_SLUGS = new Set([
  "dermatology", "skin-treatments", "hair-treatments", "acne", "acne-treatment",
  "hair-fall", "pigmentation", "dandruff",
]);

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = findService(params.slug);
    if (!s) throw notFound();
    return { service: s };
  },
  head: ({ loaderData, params }) => ({
    meta: [
      { title: loaderData?.service.metaTitle ?? "Service | Viva Skin Clinic" },
      { name: "description", content: loaderData?.service.metaDescription ?? "" },
      { property: "og:title", content: loaderData?.service.title ?? "" },
      { property: "og:url", content: `https://vivaskincare.in/services/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `https://vivaskincare.in/services/${params.slug}` }],
    scripts: loaderData?.service.faqs ? [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context":"https://schema.org","@type":"FAQPage",
        mainEntity: loaderData.service.faqs.map(f => ({
          "@type":"Question", name: f.q,
          acceptedAnswer:{ "@type":"Answer", text: f.a },
        })),
      }),
    }] : [],
  }),
  component: ServicePage,
});

function ServicePage() {
  const { service } = Route.useLoaderData();
  const related = CATEGORIES.filter((c) => c.slug !== service.slug).slice(0, 3);
  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 md:py-20">
          <p className="text-xs uppercase tracking-widest text-primary/70">Viva Skin Clinic • Surat & Ahmedabad</p>
          <h1 className="mt-3 text-3xl md:text-5xl font-semibold text-primary text-balance">{service.title}</h1>
          <p className="mt-4 text-muted-foreground max-w-3xl">{service.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm">Book Consultation</Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="rounded-full bg-card border border-border px-5 py-2.5 text-sm text-primary inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/>WhatsApp</a>
          </div>
        </div>
      </section>

      {/* Location availability note */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-6">
        <div className="rounded-2xl bg-secondary/40 border border-border p-4 md:p-5 text-sm flex gap-3">
          <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
          <p className="text-foreground/85">
            {OPD_SLUGS.has(service.slug) ? (
              <>Consultations are available at <Link to="/locations/surat" className="text-primary underline">Surat</Link> and <Link to="/locations/ahmedabad" className="text-primary underline">Ahmedabad</Link>. Ahmedabad OPD is available twice a month on Sunday.</>
            ) : (
              <>This service is primarily available at the <Link to="/locations/surat" className="text-primary underline">Surat center</Link>. For Ahmedabad patients, initial Skin/Hair OPD consultation is available <Link to="/locations/ahmedabad" className="text-primary underline">twice a month on Sunday</Link>.</>
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-12 grid md:grid-cols-2 gap-8">
        {service.who && (
          <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
            <h2 className="text-xl font-semibold text-primary">Who needs this treatment?</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {service.who.map((w: string) => <li key={w} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{w}</li>)}
            </ul>
          </div>
        )}
        {service.benefits && (
          <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
            <h2 className="text-xl font-semibold text-primary">What's included / Benefits</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {service.benefits.map((b: string) => <li key={b} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{b}</li>)}
            </ul>
          </div>
        )}
      </section>

      {service.process && (
        <section className="mx-auto max-w-5xl px-4 sm:px-6 py-6">
          <h2 className="text-2xl font-semibold text-primary">Treatment process</h2>
          <ol className="mt-4 grid sm:grid-cols-2 gap-3">
            {service.process.map((p: string, i: number) => (
              <li key={p} className="rounded-xl bg-secondary/40 border border-border p-4 text-sm">
                <span className="text-primary font-semibold mr-2">{String(i + 1).padStart(2, "0")}</span>{p}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-muted-foreground">Results may vary depending on individual condition, treatment plan and consistency. Consultation is required.</p>
        </section>
      )}

      {service.faqs && (
        <section className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
          <h2 className="text-2xl font-semibold text-primary text-center">FAQs</h2>
          <div className="mt-6 space-y-3">
            {service.faqs.map((f: { q: string; a: string }) => (
              <details key={f.q} className="group rounded-xl bg-card border border-border p-4">
                <summary className="cursor-pointer font-medium text-primary">{f.q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="rounded-3xl bg-gradient-plum text-primary-foreground p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">Ready for a personalized treatment plan?</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href={CALL_LINK} className="rounded-full bg-background text-primary px-5 py-2.5 text-sm inline-flex items-center gap-2"><Phone className="h-4 w-4"/> Call Now</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="rounded-full bg-accent text-accent-foreground px-5 py-2.5 text-sm inline-flex items-center gap-2"><MessageCircle className="h-4 w-4"/> WhatsApp</a>
            <Link to="/contact" className="rounded-full border border-white/30 px-5 py-2.5 text-sm">Book Consultation</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16">
        <h3 className="text-xl font-semibold text-primary mb-4">Related Services</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link key={r.slug} to="/services/$slug" params={{ slug: r.slug }} className="rounded-xl bg-card border border-border p-5 hover:shadow-card transition">
              <p className="font-medium text-primary">{r.title}</p>
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1 mt-1">View <ArrowRight className="h-3 w-3" /></span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
