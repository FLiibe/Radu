import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle,
  ChevronDown,
  Compass,
  BookOpen,
  HeartHandshake,
  Heart,
  Sparkles,
  ShieldCheck,
  Zap,
  Users,
  Award,
  MessageSquare,
  Calendar,
  ArrowRight,
  Timer,
  FileText,
  Activity,
  Brain,
  Utensils,
  Pill,
  AlertTriangle,
  Sun,
  CheckCircle2,
  Wallet,
  HelpCircle,
  ShieldAlert,
  Gift,
  Globe,
  LifeBuoy
} from 'lucide-react';

import {
  heroMockupImg,
  basicPkgImg,
  completePkgImg,
  seloGarantiaImg,
  g1_mobilizare,
  g2_dementia,
  g3_urgente,
  g4_frazar,
  g5_jurnal,
  g6_sanatate,
  b1_frazar_it,
  b2_frazar_es,
  b3_frazar_fr,
  b4_cv_letter,
  b5_jurnal_daily,
  b6_checklist,
  avatar_1,
  avatar_2,
  avatar_3,
  avatar_4
} from './assets/illustrations';

// ---------------------------------------------------------------------------
// CUSTOM GENERATED ILLUSTRATIONS
// ---------------------------------------------------------------------------

const galleryBlocks = [
  { id: 'g1', title: 'Mobilizare în Siguranță', image: g1_mobilizare },
  { id: 'g2', title: 'Comunicarea cu o Persoană cu Demență', image: g2_dementia },
  { id: 'g3', title: 'Primele Minute ale unei Urgențe', image: g3_urgente },
  { id: 'g4', title: 'Frazar de Urgență — Italiană', image: g4_frazar },
  { id: 'g5', title: 'Jurnalul Zilnic de Îngrijire', image: g5_jurnal },
  { id: 'g6', title: 'Protejarea Sănătății Tale Emoționale', image: g6_sanatate }
];

const modules = [
  { id: 'm1', chapter: '01', title: 'Înainte de Plecare', desc: 'Documente, ce să iei cu tine, pregătire mentală și bugetul primelor luni.', icon: Compass, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm2', chapter: '02', title: 'Tipuri de Contract de Muncă', desc: 'Convieţuire (live-in) vs. cu ore, clauze esențiale și ce să clarifici înainte.', icon: FileText, bgGradient: 'from-[#C1793A]/20 to-[#C1793A]/5', iconColor: 'text-[#C1793A]', border: 'border-[#C1793A]/20' },
  { id: 'm3', chapter: '03', title: 'Mobilizare în Siguranță', desc: 'Transferuri pat-scaun, prevenirea căderilor și a escarelor fără dureri de spate.', icon: Activity, bgGradient: 'from-[#7A9B76]/25 to-[#7A9B76]/5', iconColor: 'text-[#3E633A]', border: 'border-[#7A9B76]/30' },
  { id: 'm4', chapter: '04', title: 'Demență și Alzheimer', desc: 'Comunicare eficientă, gestionarea agitației, rutine zilnice și siguranță.', icon: Brain, bgGradient: 'from-[#C1793A]/20 to-[#C1793A]/5', iconColor: 'text-[#C1793A]', border: 'border-[#C1793A]/20' },
  { id: 'm5', chapter: '05', title: 'Alimentație și Hidratare', desc: 'Hidratare, diete speciale (diabet, disfagie) și stimularea apetitului fără forțare.', icon: Utensils, bgGradient: 'from-[#7A9B76]/25 to-[#7A9B76]/5', iconColor: 'text-[#3E633A]', border: 'border-[#7A9B76]/30' },
  { id: 'm6', chapter: '06', title: 'Siguranța Medicamentelor', desc: 'Organizare cu cutie dozatoare, verificarea datelor și prevenirea greșelilor.', icon: Pill, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm7', chapter: '07', title: 'Gestionarea Urgențelor', desc: 'Semne de AVC, infarct, căderi, convulsii și utilizarea trusei de prim ajutor.', icon: AlertTriangle, bgGradient: 'from-amber-500/20 to-amber-500/5', iconColor: 'text-amber-700', border: 'border-amber-500/30' },
  { id: 'm8', chapter: '08', title: 'Igiena Persoanei Îngrijite', desc: 'Baie, schimbarea scutecelor, prevenirea infecțiilor și păstrarea demnității.', icon: Sparkles, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm9', chapter: '09', title: 'Sănătatea Ta Emoțională', desc: 'Prevenirea "Sindromului Italia", izolarea, burnout-ul și tehnici de reducere a stresului.', icon: Sun, bgGradient: 'from-[#C1793A]/20 to-[#C1793A]/5', iconColor: 'text-[#C1793A]', border: 'border-[#C1793A]/20' },
  { id: 'm10', chapter: '10', title: 'Comunicarea cu Familia', desc: 'Cum ceri zile libere, gestionezi conflictele și negociezi salariul sau orele.', icon: MessageSquare, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm11', chapter: '11', title: 'Timpul Liber și Legătura cu Casa', desc: 'Organizarea zilelor libere, legătura cu familia din țară și rutina proprie.', icon: Calendar, bgGradient: 'from-[#7A9B76]/25 to-[#7A9B76]/5', iconColor: 'text-[#3E633A]', border: 'border-[#7A9B76]/30' },
  { id: 'm12', chapter: '12', title: 'Planificarea Întoarcerii și Banilor', desc: 'Economisire lunară, pensie, contribuții UE și pregătirea reintegrării.', icon: Wallet, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm13', chapter: '13', title: 'Întrebări Frecvente la Început', desc: 'Răspunsuri la temerile obișnuite: adaptare, ostilitate, sarcini necontractuale.', icon: HelpCircle, bgGradient: 'from-[#C1793A]/20 to-[#C1793A]/5', iconColor: 'text-[#C1793A]', border: 'border-[#C1793A]/20' },
  { id: 'm14', chapter: '14', title: 'Glosar de Termeni Utili', desc: 'Dicționar practic de termeni din Italia, Spania și Franța (Badante, Colf, CCNL).', icon: BookOpen, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm15', chapter: '15', title: '10 Greșeli Frecvente la Început', desc: 'Cele mai comune greșeli ale îngrijitoarelor la început și cum să le eviți.', icon: ShieldAlert, bgGradient: 'from-amber-500/20 to-amber-500/5', iconColor: 'text-amber-700', border: 'border-amber-500/30' },
  { id: 'm16', chapter: '16', title: 'Construirea Încrederii din Prima Zi', desc: 'Cum câștigi încrederea persoanei îngrijite și a familiei prin gesturi mici.', icon: HeartHandshake, bgGradient: 'from-[#7A9B76]/25 to-[#7A9B76]/5', iconColor: 'text-[#3E633A]', border: 'border-[#7A9B76]/30' },
  { id: 'm17', chapter: '17', title: 'Sărbătorile Departe de Casă', desc: 'Gestionarea sărbătorilor, a dorului de casă și crearea de mici ritualuri.', icon: Gift, bgGradient: 'from-[#C1793A]/20 to-[#C1793A]/5', iconColor: 'text-[#C1793A]', border: 'border-[#C1793A]/20' },
  { id: 'm18', chapter: '18', title: 'Diferențe Culturale', desc: 'Obiceiuri specifice și reguli nescrise din Italia, Spania și Franța.', icon: Globe, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm19', chapter: '19', title: 'Resurse Utile', desc: 'Organizații de sprijin, comunitatea românească, servicii consulare și linii d\'ajutor.', icon: LifeBuoy, bgGradient: 'from-[#7A9B76]/25 to-[#7A9B76]/5', iconColor: 'text-[#3E633A]', border: 'border-[#7A9B76]/30' },
  { id: 'm20', chapter: '20', title: 'Situații Frecvente de Întâlnit', desc: 'Scenarii reale din munca zilnică și cum să reacționezi în mod corect.', icon: Users, bgGradient: 'from-[#0F5C56]/20 to-[#0F5C56]/5', iconColor: 'text-[#0F5C56]', border: 'border-[#0F5C56]/20' },
  { id: 'm21', chapter: '21', title: 'Cuvinte pentru Zilele Grele', desc: 'Gânduri de încurajare și sprijin moral pentru momentele când te simți singură.', icon: Heart, bgGradient: 'from-[#C1793A]/20 to-[#C1793A]/5', iconColor: 'text-[#C1793A]', border: 'border-[#C1793A]/20' },
  { id: 'm22', chapter: '22', title: 'Checklist Final și Resurse', desc: 'Lista completă de verificare înainte de plecare, siguranță zilnică și drepturi.', icon: CheckCircle2, bgGradient: 'from-[#7A9B76]/25 to-[#7A9B76]/5', iconColor: 'text-[#3E633A]', border: 'border-[#7A9B76]/30' }
];

const targets = [
  { title: 'Îngrijitoare la Început de Drum', desc: 'Care vor să evite greșelile din primele săptămâni și să se simtă pregătite din prima zi.' },
  { title: 'Îngrijitoare cu Experiență', desc: 'Care vor tehnici actualizate și materiale organizate, nu doar ce au învățat "din mers".' },
  { title: 'Femei Care Urmează Să Plece', desc: 'Care vor să se pregătească din timp, înainte de a ajunge într-o casă străină.' },
  { title: 'Îngrijitoare Care Vor Să-Și Protejeze Sănătatea', desc: 'Care nu vor doar să reziste, ci să facă față bine, pe termen lung.' }
];

const bonuses = [
  { id: 'b1', number: 1, title: 'Frazar de Urgență — Italiană', desc: 'Fraze practice pentru urgențe și comunicarea zilnică cu persoana îngrijită și familia.', price: 17, image: b1_frazar_it },
  { id: 'b2', number: 2, title: 'Frazar de Urgență — Spaniolă', desc: 'Același concept, pentru cele care lucrează în Spania.', price: 17, image: b2_frazar_es },
  { id: 'b3', number: 3, title: 'Frazar de Urgență — Franceză', desc: 'Pentru Franța și Belgia francofonă.', price: 17, image: b3_frazar_fr },
  { id: 'b4', number: 4, title: 'CV și Scrisoare de Prezentare', desc: 'Șablon gata de completat pentru a-ți găsi următorul loc de muncă în îngrijire.', price: 12, image: b4_cv_letter },
  { id: 'b5', number: 5, title: 'Jurnal Zilnic de Îngrijire', desc: 'Planner de printat: medicamente, activități, observații — îl folosești în fiecare zi.', price: 9, image: b5_jurnal_daily },
  { id: 'b6', number: 6, title: 'Checklist de Urgență de Printat', desc: 'O singură pagină de pus pe frigider: ce faci în caz de cădere sau AVC.', price: 7, image: b6_checklist }
];

const heroAvatars = [avatar_1, avatar_2, avatar_3, avatar_4];

const testimonialsList = [
  { id: 't1', name: 'Maria D.', date: '3 Ianuarie 2026', avatar: avatar_1, stars: 5, content: 'Aș fi vrut să am acest ghid din prima săptămână, nu după trei luni de greșeli. Partea despre demență mi-a fost cel mai de folos.', role: 'Îngrijitoare în Italia' },
  { id: 't2', name: 'Ioana P.', date: '18 Ianuarie 2026', avatar: avatar_2, stars: 5, content: 'Frazarul în spaniolă m-a salvat de multe ori, mai ales la început când nu înțelegeam tot ce spunea familia.', role: 'Îngrijitoare în Spania' },
  { id: 't3', name: 'Elena V.', date: '22 Ianuarie 2026', avatar: avatar_3, stars: 5, content: 'Jurnalul zilnic l-am printat imediat, îl folosesc în fiecare zi ca să nu uit nimic despre starea doamnei pe care o îngrijesc.', role: 'Îngrijitoare în Franța' },
  { id: 't4', name: 'Cristina M.', date: '2 Februarie 2026', avatar: avatar_4, stars: 5, content: 'Capitolul despre mobilizare m-a ajutat să nu mă mai accidentez la spate. Explicat simplu, cu pași clari.', role: 'Îngrijitoare în Italia' },
  { id: 't5', name: 'Ana T.', date: '9 Februarie 2026', avatar: avatar_1, stars: 5, content: 'Plec luna viitoare în Germania și am citit ghidul din timp — mă simt mult mai pregătită decât aș fi fost altfel.', role: 'Viitoare îngrijitoare' },
  { id: 't6', name: 'Gabriela S.', date: '20 Februarie 2026', avatar: avatar_2, stars: 5, content: 'Partea despre sănătatea mea emoțională m-a făcut să înțeleg că nu sunt singura care se simte așa. Mi-a dat curaj.', role: 'Îngrijitoare în Italia' },
  { id: 't7', name: 'Raluca N.', date: '5 Martie 2026', avatar: avatar_3, stars: 5, content: 'Checklist-ul de urgență stă pe frigider de trei luni. Simplu, dar exact ce am nevoie la îndemână.', role: 'Îngrijitoare în Spania' }
];

const faqs = [
  { id: 'f1', question: 'Trebuie să am experiență ca îngrijitoare?', answer: 'Nu, ghidul e scris și pentru cele care abia încep — explică totul de la bază, fără termeni medicali complicați.' },
  { id: 'f2', question: 'Funcționează dacă lucrez în altă țară decât Italia, Spania sau Franța?', answer: 'Da, conținutul principal e valabil oriunde lucrezi — frazarele sunt bonusuri suplimentare pentru cele trei țări.' },
  { id: 'f3', question: 'În ce format primesc materialele?', answer: 'PDF, poți citi de pe telefon, tabletă sau calculator, și poți printa jurnalul și checklist-ul.' },
  { id: 'f4', question: 'Ghidul înlocuiește o formare profesională?', answer: 'Nu — este un material educativ, practic și ușor de urmat, dar nu înlocuiește personalul medical calificat sau o formare oficială.' },
  { id: 'f5', question: 'Am garanție?', answer: 'Da, garanție necondiționată de 7 zile. Dacă simți că ghidul nu te ajută, ne scrii și îți returnăm banii, fără întrebări.' },
  { id: 'f6', question: 'Primesc actualizări gratuite?', answer: 'Da, cu Pachetul Complet ai acces pe viață și primești gratuit orice actualizare viitoare a ghidului și a bonusurilor.' }
];

function UpsellModal({ isOpen, onAccept, onDecline }: { isOpen: boolean; onAccept: () => void; onDecline: () => void }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-[#FAF7F2]"
      >
        <h3 className="text-xl font-bold font-heading text-[#0F5C56] text-center">Stai puțin — o ultimă ofertă</h3>
        <p className="text-sm text-slate-600 text-center mt-3 leading-relaxed">
          Înainte să continui cu Pachetul Ghid, poți debloca <strong>tot pachetul complet</strong> (ghid + 6 bonusuri, valoare 91€) doar cu <strong>3€ în plus</strong> — o singură dată, acum.
        </p>
        <div className="mt-6 space-y-3">
          <button
            onClick={onAccept}
            className="w-full py-3.5 bg-[#C1793A] hover:bg-[#a8662e] text-white font-bold rounded-2xl text-sm uppercase tracking-wide cursor-pointer transition-all shadow-md"
          >
            Da, vreau tot pachetul — 9,90€
          </button>
          <button
            onClick={onDecline}
            className="w-full py-3 text-slate-400 font-medium text-xs underline cursor-pointer"
          >
            Nu, mulțumesc, continui doar cu ghidul de bază
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [showUpsell, setShowUpsell] = useState(false);

  const triggerCheckout = (plan: string) => {
    const urls: Record<string, string> = {
      basic: 'https://pay.hotmart.com/C107128656X',
      complete: 'https://pay.hotmart.com/K107128623D?off=fvyurddh',
      upsell: 'https://pay.hotmart.com/K107128623D?off=jdt4rg21'
    };
    window.location.href = urls[plan] || urls.complete;
  };

  const handleBasicClick = () => setShowUpsell(true);
  const toggleFaq = (id: string) => setActiveFaq(activeFaq === id ? null : id);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D3748]">
      {/* Banner urgență */}
      <div className="bg-[#C1793A] text-white py-2.5 px-4 text-center text-xs md:text-sm font-bold flex items-center justify-center gap-2 uppercase tracking-wide">
        <span className="flex items-center gap-2">
          <Timer className="w-4 h-4 animate-pulse" />
          Ofertă specială, timp limitat — Expiră în: <span className="font-mono bg-white/20 px-1.5 py-0.5 rounded">{formatTime(timeLeft)}</span>
        </span>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F3EEE3] to-[#FAF7F2] pt-12 md:pt-20 pb-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#0F5C56]/10 border border-[#0F5C56]/20 rounded-full text-xs font-semibold text-[#0F5C56] mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Ghid digital pentru îngrijitoare</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-[#0F5C56] tracking-tight leading-tight max-w-4xl mx-auto">
            Ghidul pe care aș fi vrut să-l am în <span className="text-[#C1793A]">prima mea zi</span> de îngrijitoare în străinătate
          </h1>

          <div className="relative mt-12 mb-8 max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-[#0F5C56]/10 rounded-3xl filter blur-3xl -z-10 transform scale-95" />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden rounded-2xl shadow-2xl border border-white/80 bg-white/60 p-2 md:p-3"
            >
              <img src={heroMockupImg} alt="Mockup ghid pe telefon și tabletă" className="w-full h-auto rounded-xl object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </div>

          <p className="mt-8 text-base md:text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Peste <strong className="font-bold text-[#0F5C56]">50 de pagini</strong> de tehnici practice, siguranță și supraviețuire emoțională <strong className="font-bold text-[#0F5C56]">pentru românce care lucrează cu persoane vârstnice</strong> — scris de la femeie la femeie, fără termeni medicali complicați.
          </p>

          <div className="mt-8 mb-10">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('pachet-complet')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              className="px-8 py-4 bg-[#C1793A] hover:bg-[#a8662e] text-white font-bold font-heading text-lg md:text-xl rounded-2xl shadow-xl flex items-center justify-center gap-3 mx-auto transition-all uppercase tracking-wider cursor-pointer"
            >
              Vreau ghidul acum
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 mt-6">
            <div className="flex items-center -space-x-2">
              {heroAvatars.map((av, idx) => (
                <img key={idx} src={av} alt="" className="w-8 h-8 rounded-full border-2 border-white object-cover" referrerPolicy="no-referrer" />
              ))}
            </div>
            <p className="text-sm font-semibold text-[#0F5C56]">Sute de îngrijitoare au descărcat deja ghidul</p>
          </div>
        </div>
      </section>

      {/* Gallery — Vezi din interior */}
      <section className="py-16 px-4 bg-white border-t border-[#0F5C56]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="px-3.5 py-1 bg-[#0F5C56]/10 text-[#0F5C56] rounded-full text-xs font-semibold uppercase tracking-wider">Vezi din interior</span>
            <h2 className="text-2xl md:text-4xl font-bold font-heading text-[#0F5C56] mt-3">Un ghid făcut pentru realitatea ta zilnică</h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto leading-relaxed">
              Capitole, frazare și materiale de printat, gata de folosit — nu doar teorie.
            </p>
          </div>

          <div className="relative w-full overflow-hidden my-10 py-4">
            <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-white via-white/90 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-white via-white/90 to-transparent z-10 pointer-events-none" />
            <div className="flex w-max gap-6 animate-marquee hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
              {[...galleryBlocks, ...galleryBlocks, ...galleryBlocks].map((block, idx) => (
                <motion.div key={`${block.id}-${idx}`} whileHover={{ scale: 1.02 }} className="w-72 md:w-80 flex-shrink-0 rounded-2xl overflow-hidden border border-[#0F5C56]/10 bg-[#FAF7F2] p-3 shadow-sm hover:shadow-md">
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-100">
                    <img src={block.image} alt={block.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-base font-bold font-heading text-[#0F5C56]">{block.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modules — Ce vei primi */}
      <section className="py-20 px-4 bg-[#FAF7F2] border-t border-[#0F5C56]/10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0F5C56]/10 text-[#0F5C56] rounded-full text-xs font-bold uppercase tracking-widest border border-[#0F5C56]/15 shadow-sm">
              <BookOpen className="w-3.5 h-3.5 text-[#0F5C56]" />
              Conținut complet
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-[#0F5C56] mt-4 tracking-tight">
              Ce vei primi în Ghid
            </h2>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
              22 capitole practice, organizate clar, gata de citit de pe telefon oricând ai nevoie.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="group relative p-6 bg-white rounded-3xl border border-[#0F5C56]/12 hover:border-[#0F5C56]/35 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Icon Box + Chapter Badge */}
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${mod.bgGradient} border ${mod.border} shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 flex items-center justify-center shrink-0`}>
                        <Icon className={`w-6 h-6 ${mod.iconColor}`} />
                      </div>
                      <span className="text-[11px] font-extrabold tracking-widest text-[#0F5C56]/70 bg-[#FAF7F2] px-3 py-1 rounded-full border border-[#0F5C56]/12 uppercase shadow-2xs">
                        Cap. {mod.chapter}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="font-bold font-heading text-lg text-[#0F5C56] group-hover:text-[#C1793A] transition-colors duration-200 leading-snug">
                      {mod.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-600 mt-2.5 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Targets */}
      <section className="py-16 px-4 bg-white border-t border-[#0F5C56]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="px-3.5 py-1 bg-[#C1793A]/10 text-[#C1793A] rounded-full text-xs font-semibold uppercase tracking-wider">Pentru cine e</span>
            <h2 className="text-2xl md:text-4xl font-bold font-heading text-[#0F5C56] mt-3">Ideal pentru tine dacă...</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {targets.map((tgt, idx) => (
              <div key={idx} className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#0F5C56]/10 hover:border-[#0F5C56]/20 transition-all">
                <div className="w-10 h-10 rounded-full bg-[#7A9B76]/15 border border-[#7A9B76]/30 flex items-center justify-center mb-4 shadow-sm">
                  <CheckCircle className="w-5 h-5 text-[#7A9B76]" />
                </div>
                <h4 className="font-bold font-heading text-base text-[#0F5C56]">{tgt.title}</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{tgt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bonuses */}
      <section className="py-16 px-4 bg-[#FAF7F2] border-t border-[#0F5C56]/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="px-3.5 py-1 bg-[#C1793A]/10 text-[#C1793A] rounded-full text-xs font-semibold uppercase tracking-wider">Bonusuri incluse</span>
            <h2 className="text-2xl md:text-4xl font-bold font-heading text-[#0F5C56] mt-3">Plus, primești 6 materiale suplimentare</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bonuses.map((bonus) => (
              <div key={bonus.id} className="bg-white border border-[#0F5C56]/10 rounded-3xl p-5 shadow-sm flex flex-col justify-between hover:shadow-lg hover:scale-[1.01] transition-all">
                <div>
                  <div className="aspect-square w-full rounded-2xl overflow-hidden mb-5 bg-[#FAF7F2] border border-[#0F5C56]/10">
                    <img src={bonus.image} alt={bonus.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <span className="text-[#C1793A] font-bold text-xs uppercase tracking-wider block mb-2">BONUS #{bonus.number}</span>
                  <h4 className="font-bold font-heading text-base md:text-lg text-[#0F5C56] leading-snug mb-3">{bonus.title}</h4>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mb-6">{bonus.desc}</p>
                </div>
                <div>
                  <div className="border-t border-[#0F5C56]/10 my-4" />
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-sm text-slate-400 line-through font-semibold">{bonus.price}€</span>
                    <span className="text-sm font-bold text-[#7A9B76] uppercase">Inclus</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-5 bg-[#7A9B76]/15 rounded-2xl border border-[#7A9B76]/30 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-3xl mx-auto">
            <div className="text-center sm:text-left">
              <span className="text-xs text-[#0F5C56] font-bold uppercase tracking-wide">Economie imediată</span>
              <p className="text-sm text-slate-700 mt-0.5">Valoarea totală a bonusurilor dacă le-ai cumpăra separat:</p>
            </div>
            <div className="text-center sm:text-right">
              <span className="text-lg text-slate-400 line-through font-bold block">79€</span>
              <span className="text-2xl font-black font-heading text-[#0F5C56]">INCLUS ÎN PACHETUL COMPLET</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white border-t border-b border-[#0F5C56]/10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#FAF7F2] border border-[#0F5C56]/10 rounded-full shadow-sm text-xs font-semibold mb-6">
              <span className="font-bold font-heading text-[#0F5C56] text-sm">Excelent</span>
              <span className="text-[#C1793A] text-sm font-black">★★★★★</span>
              <span className="text-slate-500 font-medium">recenzii verificate</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold font-heading text-[#0F5C56] tracking-tight">Ce spun femeile care au citit deja ghidul</h2>
          </div>
        </div>

        <div className="relative w-full overflow-hidden my-10 py-4">
          <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <div className="flex w-full overflow-hidden">
            <div className="flex gap-6 animate-marquee-reverse hover:[animation-play-state:paused]">
              {[...testimonialsList, ...testimonialsList, ...testimonialsList].map((t, i) => (
                <div key={`${t.id}-${i}`} className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#0F5C56]/10 shadow-sm w-[350px] shrink-0 hover:scale-[1.02] transition-transform">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[#0F5C56]/10" referrerPolicy="no-referrer" />
                    <div className="text-left">
                      <h4 className="font-bold font-heading text-sm text-[#0F5C56]">{t.name}</h4>
                      <span className="text-[10px] text-slate-500 block">{t.role} · {t.date}</span>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-[#C1793A] mb-2">
                    {[...Array(t.stars)].map((_, si) => <span key={si} className="text-sm">★</span>)}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed text-left">{t.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-[#FAF7F2] border-t border-[#0F5C56]/10" id="pricing-section">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 bg-[#0F5C56]/10 text-[#0F5C56] border border-[#0F5C56]/20 rounded-full text-xs font-bold uppercase tracking-wider">Alege pachetul tău</span>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-[#0F5C56] mt-3 tracking-tight">
              Ofertă <span className="text-[#C1793A]">exclusivă</span> pe timp limitat
            </h2>
            <p className="text-slate-600 mt-4 text-sm md:text-base font-semibold max-w-2xl mx-auto">
              Plată unică. Fără abonament. Acces imediat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto items-stretch">
            {/* Pachet Ghid */}
            <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-xl border border-[#0F5C56]/10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-heading text-[#0F5C56] text-center mb-5">Pachetul Ghid</h3>
                <div className="bg-[#FAF7F2] rounded-2xl p-4 flex items-center justify-center mb-6 aspect-[4/3] sm:aspect-[1.5/1]">
                  <picture className="h-full w-full flex items-center justify-center">
                    <source srcSet="https://res.cloudinary.com/dgncwrnvw/image/upload/v1786537313/I_want_attached_selected_format_202608120920_jygepx.avif" type="image/avif" />
                    <source srcSet="https://res.cloudinary.com/dgncwrnvw/image/upload/v1786537313/I_want_attached_selected_format_202608120920_atsemc.webp" type="image/webp" />
                    <img src="https://res.cloudinary.com/dgncwrnvw/image/upload/v1786537313/I_want_attached_selected_format_202608120920_atsemc.webp" alt="Mockup Pachetul Ghid" className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                  </picture>
                </div>
                <div className="space-y-0 border-t border-[#0F5C56]/10">
                  <div className="flex items-center gap-3 py-3.5 border-b border-[#0F5C56]/10">
                    <CheckCircle className="w-4 h-4 text-[#7A9B76] shrink-0" />
                    <span className="text-slate-700 text-xs font-medium">Ghidul complet — 50+ pagini, 22 capitole</span>
                  </div>
                  {['Frazar de urgență (IT / ES / FR)', 'CV și scrisoare de prezentare', 'Jurnal zilnic de îngrijire', 'Checklist de urgență de printat'].map((item) => (
                    <div key={item} className="flex items-center gap-3 py-3.5 border-b border-[#0F5C56]/10 text-slate-400 line-through">
                      <span className="w-4 h-4 shrink-0 text-red-400 font-bold text-center">✕</span>
                      <span className="text-xs">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-[#0F5C56]/10">
                <div className="text-center mb-6">
                  <span className="text-xs text-red-500 font-bold line-through block">de 19,90€ pentru</span>
                  <span className="text-4xl md:text-5xl font-black font-heading text-[#0F5C56] block mt-1">6,90€</span>
                  <span className="text-xs text-slate-500 block font-medium mt-1">plată unică</span>
                </div>
                <button onClick={handleBasicClick} className="w-full py-4 bg-[#0F5C56] hover:bg-[#0b4743] text-white font-bold font-heading rounded-2xl shadow-md transition-all text-sm tracking-wider uppercase cursor-pointer">
                  Vreau doar Ghidul
                </button>
              </div>
            </div>

            {/* Pachet Complet */}
            <div id="pachet-complet" className="relative bg-white rounded-[32px] p-6 md:p-8 shadow-2xl border-2 border-[#C1793A] flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#C1793A] text-white text-[11px] font-extrabold uppercase tracking-widest px-5 py-1.5 rounded-full shadow-md">
                ★ CEA MAI ALEASĂ
              </div>
              <div>
                <div className="bg-[#C1793A] text-white font-bold text-xs py-2 px-4 rounded-xl text-center uppercase tracking-wider mb-4 mt-2">
                  🔥 Ofertă valabilă azi
                </div>
                <p className="text-center text-[#7A9B76] text-xs font-bold uppercase tracking-wider mb-1">Toate bonusurile incluse</p>
                <h3 className="text-2xl font-bold font-heading text-[#0F5C56] text-center mb-5">Pachetul Complet 🎁</h3>
                <div className="bg-[#FAF7F2] rounded-2xl p-4 flex items-center justify-center mb-4 aspect-[4/3] sm:aspect-[1.5/1]">
                  <picture className="h-full w-full flex items-center justify-center">
                    <source srcSet="https://res.cloudinary.com/dgncwrnvw/image/upload/v1786537071/Translate_prompt_for_image_collage_202608120914_vzqtpx.avif" type="image/avif" />
                    <source srcSet="https://res.cloudinary.com/dgncwrnvw/image/upload/v1786537071/Translate_prompt_for_image_collage_202608120914_lsaayv.webp" type="image/webp" />
                    <img src="https://res.cloudinary.com/dgncwrnvw/image/upload/v1786537071/Translate_prompt_for_image_collage_202608120914_lsaayv.webp" alt="Mockup Pachetul Complet" className="h-full w-full object-contain" referrerPolicy="no-referrer" />
                  </picture>
                </div>
                <div className="space-y-0 border-t border-[#0F5C56]/10">
                  <div className="flex items-center gap-3 py-3.5 border-b border-[#0F5C56]/10">
                    <CheckCircle className="w-4 h-4 text-[#7A9B76] shrink-0" />
                    <span className="text-slate-800 text-xs font-bold">Ghidul complet — 50+ pagini, 22 capitole</span>
                  </div>
                  {bonuses.map((b) => (
                    <div key={b.id} className="flex items-center gap-3 py-3.5 border-b border-[#0F5C56]/10">
                      <CheckCircle className="w-4 h-4 text-[#7A9B76] shrink-0" />
                      <span className="text-slate-700 text-xs font-medium">🎁 Bonus #{b.number} {b.title}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 py-3.5 border-b border-[#0F5C56]/10">
                    <CheckCircle className="w-4 h-4 text-[#7A9B76] shrink-0" />
                    <span className="text-slate-700 text-xs font-medium">🔄 Acces pe viață și actualizări gratuite</span>
                  </div>
                  <div className="flex items-center gap-3 py-3.5">
                    <CheckCircle className="w-4 h-4 text-[#7A9B76] shrink-0" />
                    <span className="text-slate-700 text-xs font-medium">🛡️ Garanție necondiționată 7 zile</span>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-[#0F5C56]/10">
                <div className="text-center mb-6">
                  <span className="text-xs text-red-500 font-bold line-through block">de 91€ pentru</span>
                  <span className="text-4xl md:text-5xl font-black font-heading text-[#C1793A] block mt-1">14,90€</span>
                  <span className="text-xs text-slate-500 block font-medium mt-1">plată unică</span>
                  <span className="text-xs text-[#7A9B76] font-bold block mt-2">● Economisești 76,10€</span>
                </div>
                <button onClick={() => triggerCheckout('complete')} className="w-full py-4 bg-[#C1793A] hover:bg-[#a8662e] text-white font-bold font-heading rounded-2xl shadow-lg transition-all text-sm tracking-wider uppercase cursor-pointer">
                  Vreau Pachetul Complet
                </button>
                <span className="text-[10px] text-slate-400 block text-center mt-3">🔒 Plată 100% securizată · Garanție 7 zile</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Garanție */}
      <section className="py-16 px-4 bg-white border-t border-[#0F5C56]/10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#FAF7F2] rounded-2xl border border-[#0F5C56]/10 shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-16">
            <div className="w-28 h-28 shrink-0">
              <img src={seloGarantiaImg} alt="Sigiliu garanție 7 zile" className="w-full h-full object-contain rounded-full" referrerPolicy="no-referrer" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#7A9B76] bg-[#7A9B76]/15 border border-[#7A9B76]/30 px-3 py-1 rounded-full uppercase">Risc Zero · 7 Zile Garanție</span>
              <h3 className="text-xl font-bold font-heading text-[#0F5C56] mt-3">Garanție Necondiționată de 7 Zile</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Rambursare integrală și imediată dacă nu ești mulțumită, fără birocrație. Citește ghidul, aplică bonusurile — dacă nu e ce aveai nevoie, ne scrii un email și returnăm banii.
              </p>
            </div>
          </div>

          <div className="text-center mb-10">
            <span className="px-3.5 py-1 bg-[#0F5C56]/10 text-[#0F5C56] rounded-full text-xs font-semibold uppercase tracking-wider">Întrebări frecvente</span>
            <h2 className="text-2xl md:text-3xl font-bold font-heading text-[#0F5C56] mt-3">Întrebări frecvente</h2>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            {faqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div key={faq.id} className="bg-[#FAF7F2] border border-[#0F5C56]/10 rounded-xl overflow-hidden shadow-sm">
                  <button onClick={() => toggleFaq(faq.id)} className="w-full px-5 py-4 flex items-center justify-between text-left font-bold font-heading text-sm text-[#0F5C56] hover:bg-white/60 cursor-pointer">
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-[#0F5C56]/60 transform transition-transform ${isOpen ? 'rotate-180 text-[#C1793A]' : ''}`} />
                  </button>
                  {isOpen && <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-[#0F5C56]/10 pt-3">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F5C56] text-slate-200 py-12 px-4 border-t border-[#0F5C56] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="font-extrabold font-heading text-white block text-sm tracking-wider uppercase">Ghidul Complet al Îngrijitoarei™</span>
          <p className="text-xs text-slate-200/80 mt-2 max-w-xl mx-auto leading-relaxed">
            Material digital pentru femeile care lucrează sau urmează să lucreze ca îngrijitoare în străinătate.
          </p>
          <div className="mt-6 text-[10px] text-slate-300/60 border-t border-white/10 pt-6">
            © 2026 · Toate drepturile rezervate · Acest material are scop educativ și informativ, nu înlocuiește sfatul unui medic sau al unui profesionist calificat în îngrijire.
          </div>
        </div>
      </footer>

      <UpsellModal
        isOpen={showUpsell}
        onAccept={() => { setShowUpsell(false); triggerCheckout('upsell'); }}
        onDecline={() => { setShowUpsell(false); triggerCheckout('basic'); }}
      />
    </div>
  );
}
