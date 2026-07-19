import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

import r1 from "@/assets/result-1.jpg";
import r2 from "@/assets/result-2.jpg";
import r3 from "@/assets/result-3.jpg";
import r4 from "@/assets/result-4.jpg";
import r5 from "@/assets/result-5.jpg";
import r6 from "@/assets/result-6.jpg";

import rv1 from "@/assets/resultv-1.mp4";
import rv2 from "@/assets/resultv-2.mp4";
import rv3 from "@/assets/resultv-3.mp4";
import rv4 from "@/assets/resultv-4.mp4";
import rv5 from "@/assets/resultv-5.mp4";
import rv6 from "@/assets/resultv-6.mp4";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Patient Results | Before & After | Viva Skin Clinic Surat" },
      {
        name: "description",
        content:
          "Before-and-after patient results at Viva Skin Clinic Surat: acne, pigmentation, skin rejuvenation and more.",
      },
      { property: "og:url", content: "https://vivaskincare.in/results" },
    ],
    links: [{ rel: "canonical", href: "https://vivaskincare.in/results" }],
  }),

  component: ResultsPage,
});

function ResultsPage() {
  const resultImages = [r1, r2, r3, r4, r5, r6];
  const resultVideos = [rv1, rv2, rv3, rv4, rv5, rv6];

  return (
    <SiteLayout>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary">
            Real Results. Personalized Care.
          </h1>

          <p className="mt-4 text-muted-foreground">
            Images and videos are for educational and result demonstration
            purposes. Results vary depending on individual condition, treatment
            plan and consistency.
          </p>
        </div>
      </section>

      {/* Result Videos */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-12">
        <div className="mb-7 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary">
            Patient Result Videos
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            Watch real treatment progress and visible improvements shared for
            awareness and educational purposes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resultVideos.map((video, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-card border border-border shadow-card"
            >
              <video
                src={video}
                className="w-full aspect-[9/16] sm:aspect-[4/5] lg:aspect-[9/16] object-cover bg-black"
                controls
                preload="metadata"
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>
      </section>

      {/* Result Images */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="mb-7 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary">
            Before & After Results
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
            A glimpse of patient transformations achieved through personalized
            care and consistent treatment plans.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resultImages.map((image, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-card border border-border shadow-card"
            >
              <img
                src={image}
                alt={`Patient result ${i + 1}`}
                className="w-full h-72 object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}