import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { CALL_LINK, WHATSAPP_LINK, SURAT, AHMEDABAD } from "@/lib/site";

type Lang = "en" | "gu";
type Step = "lang" | "concern" | "location" | "details" | "guidance" | "done";

const T = {
  en: {
    greet:
      "Hello 👋 Welcome to Viva Skin Clinic. I can help you with skin, hair, laser, aesthetic or weight loss concerns. What problem are you facing?",
    pickConcern: "Please choose your concern:",
    pickLocation: "Please choose your preferred clinic location:",
    askName: "Your full name?",
    askMobile: "Your mobile number?",
    askCity: "Your city?",
    askDuration: "How long has this concern been there?",
    askMode: "Preferred consultation mode?",
    submitting: "Saving your details…",
    saved:
      "Thank you. Our team will contact you shortly. You can also call 99786 70270 or WhatsApp 9408325293.",
    disclaimer:
      "This chatbot provides basic information only. Final treatment advice requires consultation with the doctor.",
    modes: ["Clinic Visit", "Call", "WhatsApp"],
    recommend:
      "For the safest and most effective result, consultation with Dr. Akash Satasiya is recommended.",
    pickLanguage: "Please choose your language / કૃપા કરીને તમારી ભાષા પસંદ કરો",
    send: "Send",
    suratReply:
      `Great. Surat center is available full-time for consultation and procedures. You can visit Viva Skin Clinic at ${SURAT.address}.`,
    ahmedabadReply:
      `Ahmedabad center is available for Skin & Hair OPD only, twice a month on Sunday. For advanced procedures, our team may guide you to the Surat center after consultation. Address: ${AHMEDABAD.address}.`,
    locSurat: "Surat Center — Full-time consultation & procedures",
    locAhmedabad: "Ahmedabad Center — Skin & Hair OPD (twice a month Sunday)",
  },
  gu: {
    greet:
      "નમસ્તે 👋 Viva Skin Clinic માં આપનું સ્વાગત છે. હું તમને સ્કિન, હેર, લેસર, એસ્થેટિક અથવા વેઇટ લોસ સંબંધિત સમસ્યામાં મદદ કરી શકું છું. તમને કઈ સમસ્યા છે?",
    pickConcern: "તમારી સમસ્યા પસંદ કરો:",
    pickLocation: "કૃપા કરીને તમારી પસંદગીનું ક્લિનિક સ્થાન પસંદ કરો:",
    askName: "તમારું પૂરું નામ?",
    askMobile: "તમારો મોબાઈલ નંબર?",
    askCity: "તમારું શહેર?",
    askDuration: "આ સમસ્યા કેટલા સમયથી છે?",
    askMode: "પસંદગીની કન્સલ્ટેશન રીત?",
    submitting: "વિગતો સાચવી રહ્યા છીએ…",
    saved:
      "આભાર. અમારી ટીમ ટૂંક સમયમાં આપનો સંપર્ક કરશે. તમે 99786 70270 પર કૉલ અથવા 9408325293 પર WhatsApp પણ કરી શકો છો.",
    disclaimer:
      "આ ચેટબોટ માત્ર સામાન્ય માહિતી આપે છે. અંતિમ સારવાર સલાહ માટે ડોક્ટરની સલાહ જરૂરી છે.",
    modes: ["ક્લિનિક મુલાકાત", "કૉલ", "WhatsApp"],
    recommend:
      "સૌથી સુરક્ષિત અને અસરકારક પરિણામ માટે Dr. Akash Satasiya સાથે પરામર્શ કરવાની ભલામણ છે.",
    pickLanguage: "Please choose your language / કૃપા કરીને તમારી ભાષા પસંદ કરો",
    send: "મોકલો",
    suratReply:
      `સરસ. Surat સેન્ટર પૂર્ણ સમય માટે કન્સલ્ટેશન અને પ્રોસિજર માટે ઉપલબ્ધ છે. સરનામું: ${SURAT.address}.`,
    ahmedabadReply:
      `Ahmedabad સેન્ટર ફક્ત Skin & Hair OPD માટે, દર મહિને બે રવિવારે ઉપલબ્ધ છે. એડવાન્સ પ્રોસિજર માટે અમારી ટીમ તમને Surat સેન્ટરમાં માર્ગદર્શન આપશે. સરનામું: ${AHMEDABAD.address}.`,
    locSurat: "Surat Center — પૂર્ણ સમય કન્સલ્ટેશન અને પ્રોસિજર",
    locAhmedabad: "Ahmedabad Center — ફક્ત Skin & Hair OPD (દર મહિને બે રવિવારે)",
  },
};

const CONCERNS_EN = [
  "Acne / Pimples", "Acne Scars", "Pigmentation / Melasma", "Hair Fall",
  "Dandruff / Scalp", "Laser Hair Removal", "Anti-Aging / Botox / Fillers",
  "Hydra Facial / Glow", "Weight Loss", "Mole / Wart / Skin Tag", "Tattoo Removal", "Other",
];
const CONCERNS_GU = [
  "ખીલ / પિમ્પલ્સ", "ખીલના ડાઘ", "પિગ્મેન્ટેશન / મેલાસ્મા", "વાળ ખરવા",
  "ડેન્ડ્રફ / સ્કાલ્પ", "લેસર હેર રીમુવલ", "એન્ટિ-એજિંગ / બોટોક્સ / ફિલર્સ",
  "હાઈડ્રા ફેશિયલ / ગ્લો", "વેઇટ લોસ", "મોલ / વાર્ટ / સ્કિન ટેગ", "ટેટૂ રીમુવલ", "અન્ય",
];

const GUIDANCE: Record<string, string> = {
  "Acne / Pimples":
    "Acne can happen due to oil imbalance, hormones, clogged pores, lifestyle or skin sensitivity. We offer medical acne treatment, chemical peels, acne scar care, laser treatment and customized skincare.",
  "Hair Fall":
    "Hair fall may happen due to dandruff, stress, nutrition, hormones, scalp issues or genetics. We offer PRP, GFC, hair mesotherapy and customized hair regrowth programs.",
  "Pigmentation / Melasma":
    "Causes can include sun exposure, hormones, acne marks or inflammation. We offer peels, lasers, skin brightening and customized skincare programs.",
  "Laser Hair Removal":
    "Laser hair removal reduces unwanted hair safely over multiple sessions. Plan is based on skin type, hair type and area.",
};

const OPD_ONLY_CONCERNS = new Set([
  "Acne / Pimples", "Hair Fall", "Dandruff / Scalp", "Pigmentation / Melasma", "Other",
  "ખીલ / પિમ્પલ્સ", "વાળ ખરવા", "ડેન્ડ્રફ / સ્કાલ્પ", "પિગ્મેન્ટેશન / મેલાસ્મા", "અન્ય",
]);

type Msg = { from: "bot" | "user"; text: string };

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState<Step>("lang");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [concern, setConcern] = useState("");
  const [location, setLocation] = useState<"Surat" | "Ahmedabad" | "">("");
  const [form, setForm] = useState({ name: "", mobile: "", city: "", duration: "", mode: "" });
  const [field, setField] = useState<"name" | "mobile" | "city" | "duration" | "mode" | null>(null);
  const submit = useServerFn(submitLead);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, step]);

  const t = T[lang];

  const pushBot = (text: string) => setMessages((m) => [...m, { from: "bot", text }]);
  const pushUser = (text: string) => setMessages((m) => [...m, { from: "user", text }]);

  function start(l: Lang) {
    setLang(l);
    setStep("concern");
    setMessages([{ from: "bot", text: T[l].greet }, { from: "bot", text: T[l].pickConcern }]);
  }

  function chooseConcern(c: string) {
    setConcern(c);
    pushUser(c);
    const g = GUIDANCE[c];
    if (g) pushBot(g);
    pushBot(t.pickLocation);
    setStep("location");
  }

  function chooseLocation(loc: "Surat" | "Ahmedabad") {
    setLocation(loc);
    pushUser(loc === "Surat" ? t.locSurat : t.locAhmedabad);
    if (loc === "Surat") {
      pushBot(t.suratReply);
    } else {
      pushBot(t.ahmedabadReply);
      if (concern && !OPD_ONLY_CONCERNS.has(concern)) {
        pushBot(
          lang === "en"
            ? "Note: this treatment is primarily available at the Surat center. For Ahmedabad patients, initial Skin/Hair OPD is available twice a month on Sunday."
            : "નોંધ: આ સારવાર મુખ્યત્વે Surat સેન્ટરમાં ઉપલબ્ધ છે. Ahmedabad માટે, પ્રારંભિક Skin/Hair OPD દર મહિને બે રવિવારે ઉપલબ્ધ છે.",
        );
      }
    }
    pushBot(t.askName);
    setField("name");
    setStep("details");
  }

  async function handleSend() {
    const v = input.trim();
    if (!v || !field) return;
    pushUser(v);
    setInput("");
    const next = { ...form, [field]: v } as typeof form;
    setForm(next);
    if (field === "name") { setField("mobile"); pushBot(t.askMobile); }
    else if (field === "mobile") { setField("city"); pushBot(t.askCity); }
    else if (field === "city") { setField("duration"); pushBot(t.askDuration); }
    else if (field === "duration") { setField("mode"); pushBot(t.askMode); }
  }

  async function chooseMode(mode: string) {
    pushUser(mode);
    const next = { ...form, mode };
    setForm(next);
    setField(null);
    setStep("guidance");
    pushBot(t.submitting);
    try {
      const summary = messages.map((m) => `${m.from}: ${m.text}`).join("\n");
      await submit({
        data: {
          name: next.name, mobile: next.mobile, city: next.city,
          concern, language: lang,
          problem_duration: next.duration,
          preferred_mode: mode,
          preferred_location: location || undefined,
          source: "chatbot",
          chat_summary: summary,
        },
      });
      pushBot(t.recommend);
      pushBot(t.saved);
      setStep("done");
    } catch (e) {
      pushBot("Sorry, something went wrong. Please call us directly.");
    }
  }

  const concerns = lang === "en" ? CONCERNS_EN : CONCERNS_GU;

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat"
        className="fixed z-40 bottom-20 lg:bottom-6 left-4 lg:left-6 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-elegant flex items-center justify-center hover:scale-105 transition"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      {open && (
        <div className="fixed z-40 bottom-36 lg:bottom-24 left-2 right-2 sm:left-4 sm:right-auto sm:w-[380px] bg-card text-card-foreground rounded-2xl shadow-elegant border border-border overflow-hidden animate-fade-up">
          <div className="bg-gradient-plum text-primary-foreground px-4 py-3">
            <p className="font-semibold">Viva Skin Clinic Assistant</p>
            <p className="text-xs opacity-80">{t.disclaimer}</p>
          </div>
          <div className="max-h-80 overflow-y-auto p-3 space-y-2 bg-muted/40">
            {step === "lang" ? (
              <div className="space-y-3">
                <p className="text-sm">{t.pickLanguage}</p>
                <div className="flex gap-2">
                  <button onClick={() => start("en")} className="flex-1 rounded-lg bg-primary text-primary-foreground py-2 text-sm">English</button>
                  <button onClick={() => start("gu")} className="flex-1 rounded-lg bg-secondary text-secondary-foreground py-2 text-sm">ગુજરાતી</button>
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.from === "user" ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}>
                    {m.text}
                  </div>
                </div>
              ))
            )}
            {step === "concern" && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {concerns.map((c) => (
                  <button key={c} onClick={() => chooseConcern(c)} className="text-xs rounded-full border border-border bg-card px-3 py-1.5 hover:bg-secondary">{c}</button>
                ))}
              </div>
            )}
            {step === "location" && (
              <div className="flex flex-col gap-2 pt-1">
                <button onClick={() => chooseLocation("Surat")} className="text-left text-xs rounded-xl border border-border bg-card px-3 py-2 hover:bg-secondary">
                  <span className="font-semibold text-primary">{t.locSurat}</span>
                </button>
                <button onClick={() => chooseLocation("Ahmedabad")} className="text-left text-xs rounded-xl border border-border bg-card px-3 py-2 hover:bg-secondary">
                  <span className="font-semibold text-primary">{t.locAhmedabad}</span>
                </button>
              </div>
            )}
            {step === "details" && field === "mode" && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {t.modes.map((m) => (
                  <button key={m} onClick={() => chooseMode(m)} className="text-xs rounded-full bg-primary text-primary-foreground px-3 py-1.5">{m}</button>
                ))}
              </div>
            )}
            {step === "done" && (
              <div className="flex flex-wrap gap-2 pt-2">
                <a href={CALL_LINK} className="text-xs rounded-full bg-primary text-primary-foreground px-3 py-1.5">Call Now</a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-xs rounded-full bg-accent text-accent-foreground px-3 py-1.5">WhatsApp</a>
                {location && (
                  <a
                    href={location === "Surat" ? SURAT.mapsUrl : AHMEDABAD.mapsUrl}
                    target="_blank" rel="noreferrer"
                    className="text-xs rounded-full bg-card border border-border px-3 py-1.5 text-primary"
                  >
                    Get {location} Directions
                  </a>
                )}
              </div>
            )}
            <div ref={endRef} />
          </div>
          {step === "details" && field && field !== "mode" && (
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center gap-2 p-2 border-t border-border bg-background"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-full border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder={t.send + "…"}
                inputMode={field === "mobile" ? "tel" : "text"}
                autoFocus
              />
              <button type="submit" className="rounded-full bg-primary text-primary-foreground h-9 w-9 flex items-center justify-center">
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}
