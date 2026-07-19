import { Link } from "@tanstack/react-router";
import { Instagram, Phone, MessageCircle, MapPin, Mail } from "lucide-react";
import { SITE, CALL_LINK, WHATSAPP_LINK, EMAIL_LINK, LOCATIONS } from "@/lib/site";
import { CATEGORIES } from "@/lib/services-data";
import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="mt-20 bg-gradient-plum text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-10 grid gap-10 md:grid-cols-4">
        <div>
          <img src={logo} alt="Viva Skin Clinic" className="h-14 w-auto rounded-md bg-background p-1" />
          <p className="mt-4 text-sm/relaxed opacity-85">
            A comprehensive center for Dermatology, Cosmetology, Aesthetic Medicine, Hair
            Restoration, Laser Treatments, and Medical Weight Loss & Wellness in Surat,
            with Skin & Hair OPD in Ahmedabad.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm opacity-90 hover:opacity-100"
          >
            <Instagram className="h-4 w-4" /> @viva_skin_clinic
          </a>
        </div>
        <div>
          <h4 className="text-base font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-85">
            {[
              ["/about", "About"],
              ["/dr-akash-satasiya", "Dr. Akash Satasiya"],
              ["/dr-hiren-sevani", "Dr. Hiren Sevani"],
              ["/services", "Services"],

              ["/results", "Results"],
              ["/clinic-gallery", "Gallery"],
              ["/locations/surat", "Surat Center"],
              ["/locations/ahmedabad", "Ahmedabad OPD"],
              ["/contact", "Contact"],
              ["/privacy-policy", "Privacy Policy"],
              ["/terms-and-conditions", "Terms"],
              ["/sitemap", "Sitemap"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:opacity-100">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm opacity-85">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to="/services/$slug" params={{ slug: c.slug }} className="hover:opacity-100">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-base font-semibold mb-4">Our Locations</h4>
          <div className="space-y-4 text-sm opacity-90">
            {LOCATIONS.map((loc) => (
              <div key={loc.key}>
                <p className="font-semibold flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {loc.city} Center</p>
                <p className="mt-1 text-xs opacity-80 leading-relaxed">{loc.address}</p>
                <p className="mt-1 text-[11px] opacity-75 italic">{loc.shortLabel} • {loc.availability}</p>
              </div>
            ))}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <a className="flex gap-2 items-center" href={CALL_LINK}><Phone className="h-4 w-4" />{SITE.phoneDisplay}</a>
              <a className="flex gap-2 items-center" href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />WhatsApp {SITE.whatsappDisplay}</a>
              <a className="flex gap-2 items-center" href={EMAIL_LINK}><Mail className="h-4 w-4" />{SITE.email}</a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl  mb-10 lg:mb-0 px-4 sm:px-6 py-6 flex flex-col md:flex-row gap-3 justify-between items-center text-xs opacity-80">
          <p>© {new Date().getFullYear()} Viva Skin Clinic. All rights reserved.</p>
        
          <p>
            Developed by{" "}
            <a href="https://mightbemedia.in" target="_blank" rel="noreferrer" className="underline mb-15  font-medium">
              MightBeMedia
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
