export const SITE = {
  name: "Viva Skin Clinic",
  doctor: "Dr. Akash Satasiya",
  tagline: "Healthy Skin • Beautiful Hair • Natural Aesthetics • Complete Wellness",
  phone: "9978670270",
  phoneDisplay: "99786 70270",
  whatsapp: "9408325293",
  whatsappDisplay: "94083 25293",
  email: "satasiyaakash786@gmail.com",
  instagram: "https://www.instagram.com/viva_skin_clinic",
  // Backwards-compat (Surat is the primary clinic)
  address:
    "104-1st floor, V PLAZZA Building, Opp. Laxmi Enclave, Nr. Gajera School, Katargam, Surat-395004",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Viva+Skin+Clinic+V+Plazza+Katargam+Surat",
  mapsEmbed:
    "https://www.google.com/maps?q=V+Plazza+Building+Katargam+Surat&output=embed",
};

export interface ClinicLocation {
  key: "surat" | "ahmedabad";
  city: string;
  name: string;
  shortLabel: string;
  availability: string;
  availabilityShort: string;
  services: string;
  address: string;
  pin: string;
  mapsUrl: string;
  mapsEmbed: string;
}

export const LOCATIONS: ClinicLocation[] = [
  {
    key: "surat",
    city: "Surat",
    name: "Viva Skin Clinic — Surat Center",
    shortLabel: "Full-time Consultation & Procedures",
    availability: "Full-time consultation and procedures",
    availabilityShort: "Open full-time",
    services:
      "All skin, hair, laser, aesthetic, weight loss and wellness services",
    address:
      "104-1st floor, V PLAZZA Building, Opp. Laxmi Enclave, Nr. Gajera School, Katargam, Surat-395004",
    pin: "395004",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Viva+Skin+Clinic+V+Plazza+Katargam+Surat",
    mapsEmbed:
      "https://www.google.com/maps?q=V+Plazza+Building+Katargam+Surat&output=embed",
  },
  {
    key: "ahmedabad",
    city: "Ahmedabad",
    name: "Viva Skin Clinic — Ahmedabad OPD",
    shortLabel: "Skin & Hair OPD Only",
    availability: "Available twice a month on Sunday",
    availabilityShort: "Twice a month • Sunday",
    services: "Skin & Hair OPD consultation only",
    address:
      "19, Rajmandir Residency, Near VIP School, New Nikol, Ahmedabad - 382350",
    pin: "382350",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Rajmandir+Residency+New+Nikol+Ahmedabad",
    mapsEmbed:
      "https://www.google.com/maps?q=Rajmandir+Residency+New+Nikol+Ahmedabad&output=embed",
  },
];

export const SURAT = LOCATIONS[0];
export const AHMEDABAD = LOCATIONS[1];

export const WHATSAPP_LINK = `https://wa.me/91${SITE.whatsapp}?text=${encodeURIComponent(
  "Hello Viva Skin Clinic, I want to book a consultation with Dr. Akash Satasiya.",
)}`;
export const CALL_LINK = `tel:+91${SITE.phone}`;
export const EMAIL_LINK = `mailto:${SITE.email}`;

export function whatsappLinkFor(location: "surat" | "ahmedabad") {
  const city = location === "surat" ? "Surat" : "Ahmedabad";
  return `https://wa.me/91${SITE.whatsapp}?text=${encodeURIComponent(
    `Hello Viva Skin Clinic, I would like to book a consultation at the ${city} center.`,
  )}`;
}
