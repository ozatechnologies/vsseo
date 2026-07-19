import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import "../styles.css";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient?: never }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Best Skin Clinic in Surat | Viva Skin Clinic" },
      { name: "description", content: "Viva Skin Clinic in Surat offers dermatology, hair restoration, laser treatments, aesthetic procedures and medical weight loss under Dr. Akash Satasiya. Book a consultation today." },
      { name: "author", content: "Viva Skin Clinic" },
      { property: "og:site_name", content: "Viva Skin Clinic" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://vivaskincare.in/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#5a2030" },
    ],
    links: [
      { rel: "icon", href: "/og-image.jpg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "MedicalClinic",
              "@id": "#viva-surat",
              name: "Viva Skin Clinic — Surat",
              url: "https://vivaskincare.in/locations/surat",
              image: "https://vivaskincare.in/og-image.jpg",
              telephone: "+91-9978670270",
              email: "satasiyaakash786@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "104-1st floor, V PLAZZA Building, Opp. Laxmi Enclave, Nr. Gajera School, Katargam",
                addressLocality: "Surat", addressRegion: "Gujarat", postalCode: "395004", addressCountry: "IN",
              },
              medicalSpecialty: ["Dermatology", "CosmeticDermatology"],
              founder: { "@type": "Physician", name: "Dr. Akash Satasiya" },
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "10:00", closes: "20:00" },
                { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "10:00", closes: "18:00" },
              ],
              sameAs: ["https://www.instagram.com/viva_skin_clinic"],
            },
            {
              "@type": "MedicalClinic",
              "@id": "#viva-ahmedabad",
              name: "Viva Skin Clinic — Ahmedabad OPD",
              url: "https://vivaskincare.in/locations/ahmedabad",
              description: "Skin & Hair OPD only. Available twice a month on Sunday. Full treatments available at Surat center.",
              telephone: "+91-9978670270",
              address: {
                "@type": "PostalAddress",
                streetAddress: "19, Rajmandir Residency, Near VIP School, New Nikol",
                addressLocality: "Ahmedabad", addressRegion: "Gujarat", postalCode: "382350", addressCountry: "IN",
              },
              medicalSpecialty: ["Dermatology"],
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "10:00", closes: "14:00" },
              ],
              parentOrganization: { "@id": "#viva-surat" },
            },
          ],
        }),
      },
    ],
  }),
  component: () => <Outlet />,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
