import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ALL_SERVICES } from "@/lib/services-data";
export const Route = createFileRoute("/sitemap")({
  head: () => ({ meta: [{ title: "Sitemap | Viva Skin Clinic" }], links: [{ rel: "canonical", href: "/sitemap" }] }),
  component: () => (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-semibold text-primary">Sitemap</h1>
        <ul className="mt-6 space-y-2 text-primary">
          {[["/","Home"],["/about","About"],["/dr-akash-satasiya","Doctor"],["/services","Services"],["/results","Results"],["/clinic-gallery","Gallery"],["/contact","Contact"],["/privacy-policy","Privacy"],["/terms-and-conditions","Terms"]].map(([to,l])=>(
            <li key={to}><Link to={to} className="hover:underline">{l}</Link></li>
          ))}
          {ALL_SERVICES.map((s) => (
            <li key={s.slug}><Link to="/services/$slug" params={{slug:s.slug}} className="hover:underline">{s.title}</Link></li>
          ))}
        </ul>
      </section>
    </SiteLayout>
  ),
});
