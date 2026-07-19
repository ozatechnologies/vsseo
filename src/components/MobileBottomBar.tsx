import { Phone, MessageCircle, Calendar } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { CALL_LINK, WHATSAPP_LINK } from "@/lib/site";

export function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-background/95 backdrop-blur border-t border-border shadow-elegant">
      <div className="grid grid-cols-3 text-xs font-medium">
        <a href={CALL_LINK} className="flex flex-col items-center justify-center py-2.5 text-primary">
          <Phone className="h-5 w-5 mb-0.5" /> Call
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-2.5 bg-primary text-primary-foreground"
        >
          <MessageCircle className="h-5 w-5 mb-0.5" /> WhatsApp
        </a>
        <Link to="/contact" className="flex flex-col items-center justify-center py-2.5 text-primary">
          <Calendar className="h-5 w-5 mb-0.5" /> Book
        </Link>
      </div>
    </div>
  );
}
