import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy | Viva Skin Clinic" }, { name: "description", content: "Privacy policy of Viva Skin Clinic." }], links: [{ rel: "canonical", href: "/privacy-policy" }] }),
  component: () => (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-16 prose prose-neutral">
        <h1 className="text-4xl font-semibold text-primary">Privacy Policy</h1>
        <p className="text-muted-foreground mt-4">User data collected via contact forms and the chatbot is used only for consultation and communication. Data includes name, phone, concern and message. Data is not sold to third parties.</p>
        <p className="text-muted-foreground mt-3">Information on this website is for educational purposes only and should not be considered medical advice. Treatment results may vary. Please consult Dr. Akash Satasiya for personalized diagnosis and treatment planning.</p>
      </article>
    </SiteLayout>
  ),
});
