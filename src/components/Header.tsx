import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { CALL_LINK, WHATSAPP_LINK } from "@/lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/dr-akash-satasiya", label: "Doctor" },
  { to: "/services", label: "Services" },
  { to: "/results", label: "Results" },
  { to: "/clinic-gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border">
      {/* Top location strip */}
      <div className="hidden md:block bg-primary/5 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-8 flex items-center justify-between text-[11px] text-foreground/70">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-primary" />
            <Link to="/locations/surat" className="hover:text-primary">Surat</Link>
            <span className="text-muted-foreground">|</span>
            <Link to="/locations/ahmedabad" className="hover:text-primary">Ahmedabad</Link>
          </span>
          <a href={CALL_LINK} className="hover:text-primary">📞 99786 70270</a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={logo} alt="Viva Skin Clinic" className="h-10 md:h-12 w-auto rounded-md" />
          <span className="sr-only">Viva Skin Clinic</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={CALL_LINK}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <Phone className="h-4 w-4" /> 99786 70270
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium shadow-elegant hover:opacity-95 transition"
          >
            Book Consultation
          </Link>
        </div>
        <button
          aria-label="Menu"
          className="lg:hidden p-2 rounded-md hover:bg-secondary"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-in">
          <div className="px-4 py-3 flex flex-col gap-1">
            <p className="text-[11px] text-muted-foreground inline-flex items-center gap-1.5 mb-2">
              <MapPin className="h-3 w-3 text-primary" /> Surat | Ahmedabad
            </p>
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-base font-medium text-foreground/85"
                activeProps={{ className: "text-primary" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-medium"
            >
              Book Consultation
            </Link>
            <a href={WHATSAPP_LINK} className="text-center text-sm text-muted-foreground py-2">
              or WhatsApp us
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
