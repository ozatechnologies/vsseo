import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { CATEGORIES, INDIVIDUAL } from "@/lib/services-data";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Skin & Hair Services in Surat | Viva Skin Clinic" },
      { name: "description", content: "Dermatology, hair restoration, laser, PRP, GFC, Hydra Facial, Botox, fillers and weight loss services at Viva Skin Clinic Surat. Book a consultation." },
      { property: "og:url", content: "https://vivaskincare.in/services" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/services" }],
  }),
  component: ServicesLayout,
});

function ServicesLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId === "/services/$slug");
  if (isChild) return <Outlet />;
  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary">Our Services</h1>
          <p className="mt-4 text-muted-foreground">Comprehensive dermatology, aesthetic, hair, laser and wellness treatments in Surat.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-semibold text-primary mb-6">Categories</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to="/services/$slug" params={{ slug: c.slug }} className="rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-elegant transition">
              <h3 className="text-lg font-semibold text-primary">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{c.intro}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary">Explore <ArrowRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
        <h2 className="text-2xl font-semibold text-primary mt-14 mb-6">Featured Treatments</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INDIVIDUAL.map((s) => (
            <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="rounded-xl bg-secondary/40 border border-border p-5 hover:bg-secondary transition">
              <p className="font-medium text-primary">{s.title}</p>
              <span className="text-xs text-muted-foreground">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
