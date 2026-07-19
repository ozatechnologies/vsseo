export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle?: string;
  category?: string;
  intro: string;
  who?: string[];
  benefits?: string[];
  process?: string[];
  faqs?: { q: string; a: string }[];
  related?: string[];
  metaTitle?: string;
  metaDescription?: string;
}

export const CATEGORIES: ServiceItem[] = [
  {
    slug: "dermatology",
    title: "Dermatology & Clinical Treatments",
    intro:
      "Viva Skin Clinic provides diagnosis and treatment for a wide range of skin, hair, and nail concerns. Every treatment plan is personalized after consultation and clinical evaluation.",
    benefits: [
      "Treatment for all skin diseases",
      "Treatment for all hair disorders",
      "Treatment for all nail disorders",
      "Acne, scars, pigmentation, melasma, freckles, open pores",
      "Hair fall, dandruff, alopecia, scalp disorders",
      "Warts, skin tags, corns, milia, mole removal",
    ],
    metaTitle: "Dermatology Clinic in Surat | Viva Skin Clinic",
    metaDescription:
      "Expert dermatology and clinical skin, hair and nail treatments in Surat under Dr. Akash Satasiya at Viva Skin Clinic.",
  },
  {
    slug: "cosmetic-dermatology",
    title: "Cosmetic Dermatology & Aesthetic Procedures",
    intro:
      "Our cosmetic dermatology treatments are designed to improve skin texture, tone, glow, firmness and overall appearance while maintaining natural-looking results.",
    benefits: [
      "Chemical peels",
      "Microdermabrasion",
      "Dermaroller & Dermapen microneedling",
      "Mesotherapy",
      "Skin tightening, lightening, brightening",
      "Skin polishing & resurfacing",
      "Anti-aging treatments",
      "Botox & dermal fillers",
      "Skin boosters",
    ],
    metaTitle: "Cosmetic Dermatology in Surat | Viva Skin Clinic",
    metaDescription:
      "Botox, fillers, peels, microneedling, skin tightening and anti-aging treatments in Surat at Viva Skin Clinic.",
  },
  {
    slug: "hair-restoration",
    title: "Hair Restoration Treatments",
    intro:
      "Doctor-guided hair restoration programs for hair fall, thinning, dandruff, scalp concerns and alopecia using personalized and evidence-based protocols.",
    benefits: [
      "Platelet Rich Plasma (PRP)",
      "Growth Factor Concentrate (GFC)",
      "Hair mesotherapy",
      "Customized hair regrowth programs",
      "Hair fall, dandruff & alopecia treatment",
      "Scalp disorder treatment",
    ],
    metaTitle: "Hair Restoration & PRP/GFC in Surat | Viva Skin Clinic",
    metaDescription:
      "PRP, GFC, hair mesotherapy and customized hair regrowth programs in Surat under Dr. Akash Satasiya.",
  },
  {
    slug: "laser-treatments",
    title: "Laser Treatments",
    intro:
      "Performed with safety, hygiene and proper consultation to target unwanted hair, pigmentation, acne scars, tattoos and skin rejuvenation needs.",
    benefits: [
      "Laser hair removal",
      "Q-Switched laser",
      "Carbon laser peel",
      "Pigmentation laser",
      "Acne scar laser",
      "Skin rejuvenation laser",
      "Tattoo removal",
    ],
    metaTitle: "Laser Treatments in Surat | Viva Skin Clinic",
    metaDescription:
      "Safe, doctor-supervised laser hair removal, Q-Switched, carbon peel, pigmentation, acne scar and tattoo removal in Surat.",
  },
  {
    slug: "skin-rejuvenation",
    title: "Skin Rejuvenation & Facials",
    intro:
      "Improve glow, hydration, skin clarity, texture and freshness with customized programs based on your skin type.",
    benefits: [
      "Hydra Facial",
      "Bridal Facial",
      "Medi Facials",
      "Customized skincare programs",
      "Skin lightening & brightening",
      "Skin polishing & resurfacing",
    ],
    metaTitle: "Skin Rejuvenation & Hydra Facial in Surat | Viva Skin Clinic",
    metaDescription:
      "Hydra Facial, bridal facials, medi facials and customized skin rejuvenation programs at Viva Skin Clinic Surat.",
  },
  {
    slug: "weight-loss-wellness",
    title: "Weight Loss & Wellness",
    intro:
      "Medically supervised weight loss and wellness programs focused on sustainable lifestyle improvement, personalized guidance and overall well-being.",
    benefits: [
      "Medical weight loss programs",
      "Personalized diet & lifestyle guidance",
      "Body contouring",
      "Wellness programs",
      "Nutrition guidance",
    ],
    metaTitle: "Medical Weight Loss Clinic in Surat | Viva Skin Clinic",
    metaDescription:
      "Doctor-supervised medical weight loss, body contouring and wellness programs in Surat at Viva Skin Clinic.",
  },
  {
    slug: "aesthetic-procedures",
    title: "Aesthetic Procedures",
    intro:
      "Performed with clinical care, hygiene and doctor supervision to improve comfort, appearance and confidence.",
    benefits: [
      "Mole removal",
      "Wart removal",
      "Skin tag removal",
      "Corn removal",
      "Milia removal",
      "Ear lobe repair",
      "Scar revision",
    ],
    metaTitle: "Aesthetic Procedures in Surat | Viva Skin Clinic",
    metaDescription:
      "Mole, wart, skin tag, corn, milia removal, ear lobe repair and scar revision in Surat at Viva Skin Clinic.",
  },
  {
    slug: "homeopathy",
    title: "Homeopathic Care",
    intro:
      "Homeopathic care at Viva Skin Clinic focuses on personalized, root-cause-based treatment for chronic and lifestyle-related health concerns. The approach is holistic, patient-centered, and designed to support long-term wellness through individualized treatment plans. Available only at the Surat clinic under Dr. Hiren Sevani (BHMS).",
    benefits: [
      "Sexual Medicine",
      "Mental Disorder",
      "Hormonal Disorder",
      "Lifestyle Disorder",
      "Infertility (Male & Female)",
      "Thyroid, PCOS / PCOD",
      "Women's health & menstrual disorders",
      "Allergic disorders & chronic skin conditions",
    ],
    who: [
      "Patients seeking root-cause, holistic treatment",
      "Chronic and lifestyle-related health concerns",
      "Hormonal, infertility and women's health issues",
    ],
    process: [
      "Detailed case analysis with Dr. Hiren Sevani (Surat only)",
      "Individualized homeopathic treatment plan",
      "Lifestyle and dietary guidance",
      "Long-term follow-up and review",
    ],
    metaTitle: "Homeopathic Treatment in Surat | Viva Skin Clinic",
    metaDescription:
      "Homeopathic consultation in Surat for sexual medicine, hormonal, mental, lifestyle, infertility and chronic disorders under Dr. Hiren Sevani (BHMS) at Viva Skin Clinic.",
  },
];


function makeService(
  slug: string,
  title: string,
  intro: string,
  extras: Partial<ServiceItem> = {},
): ServiceItem {
  return {
    slug,
    title,
    intro,
    benefits: extras.benefits ?? [
      "Doctor-led personalized treatment plan",
      "Evidence-based, internationally accepted protocols",
      "Natural-looking, sustainable results",
      "Safe, hygienic clinical environment",
    ],
    who: extras.who ?? [
      "Anyone facing this concern affecting confidence or comfort",
      "Patients seeking medically guided treatment",
    ],
    process: extras.process ?? [
      "Consultation & skin/hair evaluation with Dr. Akash Satasiya",
      "Customized treatment plan",
      "In-clinic procedure with trained staff",
      "Aftercare guidance & follow-up review",
    ],
    faqs: extras.faqs ?? [
      {
        q: "Is the treatment safe?",
        a: "Yes. All treatments are doctor-supervised and follow international safety and hygiene protocols.",
      },
      {
        q: "How many sessions are needed?",
        a: "It varies based on your condition and skin/hair type. The number of sessions is decided after consultation.",
      },
      {
        q: "When will I see results?",
        a: "Most patients begin to see visible improvement progressively. Final outcomes depend on individual response and consistency.",
      },
    ],
    metaTitle: extras.metaTitle ?? `${title} | Viva Skin Clinic`,
    metaDescription:
      extras.metaDescription ??
      `${title} at Viva Skin Clinic Surat under Dr. Akash Satasiya. Personalized, evidence-based care.`,
  };
}

export const INDIVIDUAL: ServiceItem[] = [
  makeService(
    "acne-treatment-surat",
    "Acne Treatment in Surat",
    "Acne happens due to oil imbalance, hormones, clogged pores, lifestyle and skin sensitivity. At Viva Skin Clinic we offer medical acne treatment, peels, customized skincare and laser therapies based on your skin condition.",
  ),
  makeService(
    "acne-scar-treatment-surat",
    "Acne Scar Treatment in Surat",
    "Acne scars need a combination approach. We offer microneedling, dermapen, chemical peels and laser scar revision tailored to your scar type and skin.",
  ),
  makeService(
    "pigmentation-melasma-treatment-surat",
    "Pigmentation & Melasma Treatment in Surat",
    "Pigmentation and melasma need proper diagnosis as causes can include sun exposure, hormones, acne marks or skin inflammation. We offer peels, lasers, skin brightening and customized programs.",
  ),
  makeService(
    "hair-fall-treatment-surat",
    "Hair Fall Treatment in Surat",
    "Hair fall may happen due to dandruff, stress, nutrition, hormones, scalp issues or genetics. We offer evidence-based diagnosis and customized treatment programs.",
  ),
  makeService(
    "prp-hair-treatment-surat",
    "PRP Hair Treatment in Surat",
    "Platelet Rich Plasma uses your own growth factors to stimulate scalp and hair follicles, supporting reduced hair fall and improved density over a course of sessions.",
  ),
  makeService(
    "gfc-hair-treatment-surat",
    "GFC Hair Treatment in Surat",
    "Growth Factor Concentrate is an advanced hair regrowth therapy that delivers a high concentration of growth factors to the scalp for improved hair quality and density.",
  ),
  makeService(
    "laser-hair-removal-surat",
    "Laser Hair Removal in Surat",
    "Laser hair removal helps reduce unwanted hair growth safely over multiple sessions. Treatment planning is done based on skin type, hair type and treatment area.",
  ),
  makeService(
    "hydra-facial-surat",
    "Hydra Facial in Surat",
    "A multi-step facial combining cleansing, exfoliation, extraction and hydration for instant glow, smoother texture and refreshed skin.",
  ),
  makeService(
    "botox-treatment-surat",
    "Botox Treatment in Surat",
    "Botulinum toxin treatment to soften dynamic wrinkles and fine lines for a natural, refreshed look — performed by a trained aesthetic medicine practitioner.",
  ),
  makeService(
    "dermal-fillers-surat",
    "Dermal Fillers in Surat",
    "Hyaluronic acid fillers to restore volume, refine contour and enhance facial harmony — placed with a focus on natural-looking results.",
  ),
  makeService(
    "medical-weight-loss-surat",
    "Medical Weight Loss in Surat",
    "Medically supervised weight loss with personalized diet, lifestyle and wellness guidance aimed at sustainable results.",
  ),
  makeService(
    "tattoo-removal-surat",
    "Tattoo Removal in Surat",
    "Q-Switched laser tattoo removal performed safely with proper consultation and sessions tailored to ink type and skin.",
  ),
  makeService(
    "mole-wart-skin-tag-removal-surat",
    "Mole, Wart & Skin Tag Removal in Surat",
    "Quick, hygienic clinical removal of moles, warts, skin tags, corns and milia performed under doctor supervision.",
  ),
];

export const ALL_SERVICES = [...CATEGORIES, ...INDIVIDUAL];

export function findService(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}
