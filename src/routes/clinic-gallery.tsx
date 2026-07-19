import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import c1 from "@/assets/clinic-1.jpg";
import c2 from "@/assets/clinic-2.jpg";
import c3 from "@/assets/clinic-3.jpg";
import c4 from "@/assets/clinic-4.jpg";
import c5 from "@/assets/clinic-5.jpg";

export const Route = createFileRoute("/clinic-gallery")({
  head: () => ({
    meta: [
      { title: "Clinic Gallery | Viva Skin Clinic Surat" },
      { name: "description", content: "Modern, hygienic and comfortable clinic environment at Viva Skin Clinic Surat." },
      { property: "og:url", content: "https://vivaskincare.in/clinic-gallery" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/clinic-gallery" }],
  }),
  component: () => (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary">Clinic Gallery</h1>
          <p className="mt-4 text-muted-foreground">Modern, hygienic and comfortable environment at Viva Skin Clinic.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[c1, c2, c3, c4, c5].map((s, i) => (
          <img key={i} src={s} alt={`Clinic ${i+1}`} className="rounded-2xl h-72 w-full object-cover shadow-card" loading="lazy" />
        ))}
      </section>
    </SiteLayout>
  ),
});
