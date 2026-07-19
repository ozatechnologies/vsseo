import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({ meta: [{ title: "Terms & Conditions | Viva Skin Clinic" }, { name: "description", content: "Terms and conditions of Viva Skin Clinic." }], links: [{ rel: "canonical", href: "/terms-and-conditions" }] }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-semibold text-primary">Terms &amp; Conditions</h1>
        <p className="text-muted-foreground mt-4">Website content is informational. Medical consultation is required before treatment. Results may vary based on individual factors.</p>
      </article>
    </SiteLayout>
  ),
});
