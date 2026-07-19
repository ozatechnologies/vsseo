import { MapPin, Phone, MessageCircle, Navigation, Clock } from "lucide-react";
import { CALL_LINK, whatsappLinkFor, type ClinicLocation } from "@/lib/site";

interface Props {
  location: ClinicLocation;
  highlight?: boolean;
}

export function LocationCard({ location, highlight }: Props) {
  return (
    <article
      className={`relative rounded-3xl border bg-card p-6 md:p-7 shadow-card hover:shadow-elegant transition flex flex-col ${
        highlight ? "border-primary/40" : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-secondary text-primary flex items-center justify-center">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-primary/70">Viva Skin Clinic</p>
            <h3 className="text-xl font-semibold text-primary">{location.city} Center</h3>
          </div>
        </div>
        <span
          className={`text-[10px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1 ${
            location.key === "surat"
              ? "bg-primary text-primary-foreground"
              : "bg-accent text-accent-foreground"
          }`}
        >
          {location.shortLabel}
        </span>
      </div>

      <p className="mt-4 text-sm text-muted-foreground flex items-start gap-2">
        <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
        <span>{location.availability}</span>
      </p>

      <p className="mt-3 text-sm text-foreground/85 leading-relaxed">
        {location.address}
      </p>

      <p className="mt-3 text-xs text-muted-foreground italic">{location.services}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={CALL_LINK}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs font-medium"
        >
          <Phone className="h-3.5 w-3.5" /> Call Now
        </a>
        <a
          href={whatsappLinkFor(location.key)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-accent text-accent-foreground px-4 py-2 text-xs font-medium"
        >
          <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
        </a>
        <a
          href={location.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border text-primary px-4 py-2 text-xs font-medium"
        >
          <Navigation className="h-3.5 w-3.5" /> Get Directions
        </a>
      </div>
    </article>
  );
}
