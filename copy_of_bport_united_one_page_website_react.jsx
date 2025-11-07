import React, { useEffect, useMemo, useState } from "react";
import { Menu, X, Mail, MapPin, Instagram, Facebook, Twitter, ArrowRight, Handshake, HeartHandshake, Megaphone, Users, Recycle, Droplets, Shield, Globe2, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

// ======= THEME (updated to match logo blues + soft cream background) =======
const theme = {
  brand: {
    primary: "#2F5E8D",   // circle blue from logo (approx)
    primarySoft: "#E6EFF7", // pale blue wash
    dark: "#1E3B57",       // deeper navy-blue
    accent: "#9AA4B2",     // cool gray (ring/outline)
  },
  text: {
    base: "#0f172a",
    muted: "#475569",
  },
  bg: {
    base: "#F6F1E9", // soft cream like the logo background
    soft: "#faf7f2",
    band: "#f1f5f9",
  },
};

// ======= SIMPLE I18N =======
const messages = {
  en: {
    home: "Home",
    donate: "Donate",
    mission: "Mission",
    services: "Services",
    getInvolved: "Get Involved",
    events: "Events",
    contact: "Contact",
    faq: "FAQ",
    ribbon: "Every $25 funds a period-care kit or a family food bag.",
    donateToday: "Donate Today",
    heroTitle: "Building a Stronger Bridgeport — Together.",
    heroBody:
      "BPORT United is a youth-led neighborhood organization serving immigrants, women, children, and families in Chicago’s Bridgeport. We run food drives, period-care distributions, clean-ups, and resource navigation — because change starts on our block.",
    volunteer: "Volunteer",
    partner: "Partner with Us",
    nonpartisan: "Non-partisan • Community-driven • Volunteer-powered",
    donatePower: "Donate to Power Local Care",
    donateCopy:
      "Your gift puts food on tables, provides period-care with dignity, and equips volunteers for neighborhood clean-ups. Every dollar stays in Bridgeport.",
    missionTitle: "Our Mission",
    missionCopy:
      "We empower Bridgeport residents by improving access to food, health, and local support — with special focus on immigrants, women, and children. We organize clean-ups, host distributions, and connect neighbors to resources and opportunities.",
    servicesTitle: "Services & Programs",
    servicesCopy:
      "All offerings are free and accessible. We prioritize direct support (food + care items), clean-ups, and collaborations with schools and local businesses.",
    upcoming: "Upcoming Opportunities",
    upcomingNote: "New events drop soon — follow us for sign-ups.",
    eventsTitle: "Events & Announcements",
    eventsCopy: "We’ll post photos, wins, and sign-ups here. Want a heads-up? Email us to join the list.",
    joinEmail: "Join Email List",
    contactUs: "Contact Us",
    contactCopy:
      "Have a question, want to volunteer, or propose a collaboration? Reach out — we reply within 48 hours.",
    yourName: "Your Name",
    email: "Email",
    message: "Message",
    send: "Send Message",
    isFree: "Is this free to join?",
    isFreeA:
      "Yes. All our programs and events are free. Donations help us buy supplies and expand reach, but they’re optional.",
    hours: "Can students earn service hours?",
    hoursA: "Absolutely. We sign school forms and track hours after each event.",
    partnerQ: "I’m a local business. How can I partner?",
    partnerA:
      "Co-host an event, sponsor supplies, provide space, or offer student discounts. Email us to start.",
    translateQ: "Do you offer translation?",
    translateA:
      "We try to provide bilingual flyers (EN/ZH/ES) and can connect you with language resources.",
    stickyFollow: "Follow",
    volunteerLive: "Volunteer Sign-up (Live)",
    volunteerLiveNote:
      "Use this live form to sign up in real-time. Submissions are stored in our response sheet.",
    contactLive: "Contact Form (Saves)",
    contactSaved: "Saved! We’ll email you soon.",
    submissions: "Local Submissions (private preview)",
  },
  zh: {
    home: "首页",
    donate: "捐款",
    mission: "宗旨",
    services: "服务",
    getInvolved: "参与我们",
    events: "活动",
    contact: "联系",
    faq: "常见问题",
    ribbon: "每 25 美元即可资助一套经期关怀包或一袋家庭食物。",
    donateToday: "立即捐款",
    heroTitle: "让布里奇波特更强大——一起行动。",
    heroBody:
      "BPORT United 是一个由青少年发起的社区组织，服务芝加哥布里奇波特的移民、女性、儿童和家庭。我们开展食物援助、经期关怀发放、社区清洁和资源链接——改变从我们的街区开始。",
    volunteer: "志愿者",
    partner: "合作共建",
    nonpartisan: "非党派 • 社区驱动 • 志愿者力量",
    donatePower: "捐款支持社区关怀",
    donateCopy:
      "您的捐款将把食物送到餐桌上，体面地提供经期关怀，并为清洁行动提供物资。每一美元都留在布里奇波特。",
    missionTitle: "我们的使命",
    missionCopy:
      "我们通过改善食物、健康与本地支持的可及性来赋能居民，重点关注移民、女性与儿童。我们组织清洁、举办发放活动并连接资源与机会。",
    servicesTitle: "服务与项目",
    servicesCopy:
      "所有服务均免费开放。我们优先支持直接援助（食物+关怀用品）、清洁行动，以及与学校和商家合作。",
    upcoming: "即将到来的机会",
    upcomingNote: "活动即将发布——关注我们获取报名信息。",
    eventsTitle: "活动与公告",
    eventsCopy: "我们将在此发布照片、成果与报名。想第一时间了解？给我们发邮件加入名单。",
    joinEmail: "加入邮件列表",
    contactUs: "联系我们",
    contactCopy: "有问题、想做志愿者或合作？欢迎联系——我们 48 小时内回复。",
    yourName: "姓名",
    email: "邮箱",
    message: "留言",
    send: "发送",
    isFree: "参与是免费的吗？",
    isFreeA: "是的。我们的项目和活动都是免费的。捐款用于购买物资，但并非必须。",
    hours: "学生可以获得服务时数吗？",
    hoursA: "当然。每次活动后我们都会记录并签字。",
    partnerQ: "我是本地商家，如何合作？",
    partnerA: "共同举办活动、赞助物资、提供场地或学生折扣。发邮件开启合作。",
    translateQ: "你们提供翻译吗？",
    translateA: "我们尽力提供双语（英/中/西）海报，并可链接语言资源。",
    stickyFollow: "关注",
    volunteerLive: "志愿者实时报名",
    volunteerLiveNote: "使用此在线表单实时报名。提交将进入我们的响应表。",
    contactLive: "联系表（已保存）",
    contactSaved: "已保存！我们会尽快邮件联系。",
    submissions: "本地提交（仅预览）",
  },
  es: {
    home: "Inicio",
    donate: "Donar",
    mission: "Misión",
    services: "Servicios",
    getInvolved: "Participa",
    events: "Eventos",
    contact: "Contacto",
    faq: "Preguntas",
    ribbon: "Cada $25 financia un kit de higiene menstrual o una bolsa de alimentos.",
    donateToday: "Dona hoy",
    heroTitle: "Construyendo un Bridgeport más fuerte — juntos.",
    heroBody:
      "BPORT United es una organización comunitaria dirigida por jóvenes que sirve a inmigrantes, mujeres, niños y familias en Bridgeport, Chicago. Hacemos colectas de alimentos, distribuimos productos menstruales, limpiamos y conectamos recursos — el cambio empieza en nuestra cuadra.",
    volunteer: "Voluntariado",
    partner: "Aliarse con nosotros",
    nonpartisan: "No partidista • Impulsado por la comunidad • Voluntariado",
    donatePower: "Dona para impulsar el cuidado local",
    donateCopy:
      "Tu apoyo pone comida en la mesa, provee cuidado menstrual con dignidad y equipa a voluntarios para limpiezas del vecindario. Cada dólar se queda en Bridgeport.",
    missionTitle: "Nuestra misión",
    missionCopy:
      "Empoderamos a los residentes mejorando el acceso a alimentos, salud y apoyo local — con enfoque en inmigrantes, mujeres y niños.",
    servicesTitle: "Servicios y programas",
    servicesCopy:
      "Todo es gratuito y accesible. Priorizamos apoyo directo, limpiezas y colaboraciones con escuelas y negocios.",
    upcoming: "Próximas oportunidades",
    upcomingNote: "Pronto habrá nuevos eventos — síguenos para inscribirte.",
    eventsTitle: "Eventos y anuncios",
    eventsCopy: "Publicaremos fotos, logros e inscripciones aquí. ¿Quieres aviso? Escríbenos por email.",
    joinEmail: "Unirme a la lista",
    contactUs: "Contáctanos",
    contactCopy:
      "¿Tienes preguntas, quieres ser voluntario o proponer una colaboración? Escríbenos — respondemos en 48 horas.",
    yourName: "Tu nombre",
    email: "Correo",
    message: "Mensaje",
    send: "Enviar",
    isFree: "¿Es gratis unirse?",
    isFreeA:
      "Sí. Todos nuestros programas y eventos son gratuitos. Las donaciones ayudan a comprar insumos, pero son opcionales.",
    hours: "¿Puedo ganar horas de servicio?",
    hoursA: "Claro. Firmamos formularios escolares y registramos horas tras cada evento.",
    partnerQ: "Soy un negocio local. ¿Cómo colaboro?",
    partnerA:
      "Cocrea un evento, patrocina insumos, presta espacio u ofrece descuentos estudiantiles. Escríbenos.",
    translateQ: "¿Ofrecen traducción?",
    translateA:
      "Procuramos carteles bilingües (EN/ZH/ES) y podemos conectarte con recursos lingüísticos.",
    stickyFollow: "Sigue",
    volunteerLive: "Registro de voluntariado (en vivo)",
    volunteerLiveNote:
      "Usa este formulario para registrarte en tiempo real. Tus respuestas se guardan en nuestra hoja.",
    contactLive: "Formulario de contacto (guarda)",
    contactSaved: "¡Guardado! Te escribiremos pronto.",
    submissions: "Envíos locales (vista privada)",
  },
};

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const Button = ({ href, onClick, children, variant = "primary", className = "" }) => {
  const styles =
    variant === "primary"
      ? `inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold text-white shadow-md hover:shadow-lg transition active:scale-[.99] ${className}`
      : `inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold border shadow-sm hover:shadow-md transition active:scale-[.99] ${className}`;
  const bg = variant === "primary" ? theme.brand.primary : "transparent";
  const color = variant === "primary" ? "#fff" : theme.brand.primary;
  const border = variant === "primary" ? "none" : `2px solid ${theme.brand.primary}`;
  const style = { backgroundColor: bg, color, border };
  const Comp = href ? "a" : "button";
  return (
    <Comp href={href} onClick={onClick} style={style} className={styles}>
      {children}
    </Comp>
  );
};

const NavLink = ({ to, label, onClick }) => (
  <a href={to} onClick={onClick} className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100">
    {label}
  </a>
);

const FloatingDonate = () => (
  <a
    href="https://gofund.me/3c1dbb426"
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-6 right-6 z-[60] rounded-full px-5 py-3 font-bold shadow-xl hover:shadow-2xl"
    style={{ backgroundColor: theme.brand.dark, color: "#fff" }}
  >
    Donate <ArrowRight size={16} />
  </a>
);

const StickySocial = () => (
  <div className="fixed top-1/2 -translate-y-1/2 left-3 z-[55] flex flex-col gap-3">
    {[
      { icon: <Instagram size={18} />, href: "#" },
      { icon: <Facebook size={18} />, href: "#" },
      { icon: <Twitter size={18} />, href: "#" },
    ].map((s, i) => (
      <a key={i} href={s.href} className="p-2 rounded-xl border bg-white/90 hover:bg-white shadow-sm hover:shadow">
        {s.icon}
      </a>
    ))}
  </div>
);

const LangSwitcher = ({ lang, setLang }) => {
  const [open, setOpen] = useState(false);
  const label = lang === "en" ? "EN" : lang === "zh" ? "中文" : "ES";
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hover:bg-slate-50"
      >
        <Globe2 size={16} /> {label} <ChevronDown size={14} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-32 rounded-xl border bg-white shadow-lg overflow-hidden">
          <button onClick={() => { setLang("en"); setOpen(false); }} className="w-full text-left px-3 py-2 hover:bg-slate-50">English</button>
          <button onClick={() => { setLang("zh"); setOpen(false); }} className="w-full text-left px-3 py-2 hover:bg-slate-50">中文</button>
          <button onClick={() => { setLang("es"); setOpen(false); }} className="w-full text-left px-3 py-2 hover:bg-slate-50">Español</button>
        </div>
      )}
    </div>
  );
};

export default function BportUnitedSite() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const t = useMemo(() => messages[lang], [lang]);

  // LocalStorage-backed contact submissions (simple persistence demo)
  const [saved, setSaved] = useState(false);
  const [rows, setRows] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bport_contact") || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("bport_contact", JSON.stringify(rows));
  }, [rows]);

  const nav = [
    { to: "#home", label: t.home },
    { to: "#donate", label: t.donate },
    { to: "#mission", label: t.mission },
    { to: "#services", label: t.services },
    { to: "#get-involved", label: t.getInvolved },
    { to: "#events", label: t.events },
    { to: "#contact", label: t.contact },
    { to: "#faq", label: t.faq },
  ];

  // Animation helpers
  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5 },
  };

  return (
    <div style={{ backgroundColor: theme.bg.base, color: theme.text.base }} className="min-h-screen">
      <FloatingDonate />
      <StickySocial />

      {/* Donation ribbon */}
      <div className="w-full text-center text-sm" style={{ backgroundColor: theme.brand.primary, color: "#fff" }}>
        <Section className="py-2">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="font-semibold">{t.ribbon}</span>
            <Button href="#donate" variant="outline">{t.donateToday}</Button>
          </div>
        </Section>
      </div>

      {/* Header / Nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-slate-200">
        <Section className="py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <img alt="BPORT United logo" src="/logo-bport.png" className="h-10 w-10 rounded-xl object-cover ring-2" style={{ ringColor: theme.brand.accent }} />
            <div>
              <div className="text-lg sm:text-xl font-extrabold tracking-tight" style={{ color: theme.brand.dark }}>BPORT United</div>
              <div className="text-xs text-slate-500 -mt-1">It Starts With Us</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} label={n.label} />
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <LangSwitcher lang={lang} setLang={setLang} />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <LangSwitcher lang={lang} setLang={setLang} />
            <button onClick={() => setOpen(!open)} className="p-2 rounded-xl hover:bg-slate-100">{open ? <X/> : <Menu/>}</button>
          </div>
        </Section>
        {open && (
          <div className="md:hidden border-t border-slate-200">
            <Section className="py-2 flex flex-col">
              {nav.map((n) => (
                <NavLink key={n.to} to={n.to} label={n.label} onClick={() => setOpen(false)} />
              ))}
            </Section>
          </div>
        )}
      </header>

      {/* Hero */}
      <div id="home" className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${theme.brand.primary} 0%, ${theme.brand.dark} 60%)` }}>
        <Section className="py-18 sm:py-24 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div {...fadeUp}>
              <h1 className="text-3xl sm:text-5xl font-black leading-tight">{t.heroTitle}</h1>
              <p className="mt-4 text-lg text-sky-100 max-w-prose">{t.heroBody}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="#donate">{t.donate} <ArrowRight size={18}/></Button>
                <Button href="mailto:bportunited@gmail.com" variant="outline">{t.volunteer}</Button>
              </div>
              <div className="mt-6 text-sky-100 text-sm">{t.nonpartisan}</div>
            </motion.div>
            <motion.div className="lg:justify-self-end" {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="rounded-3xl shadow-2xl p-4 bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <div className="aspect-[4/3] w-full rounded-2xl bg-white/10 flex items-center justify-center overflow-hidden">
                  <img src="/logo-bport.png" alt="BPORT United Logo" className="h-full w-full object-contain" />
                </div>
              </div>
            </motion.div>
          </div>
        </Section>
      </div>

      {/* Donate Section (GoFundMe embed + tiers) */}
      <div id="donate" className="py-16" style={{ backgroundColor: theme.bg.soft }}>
        <Section>
          <motion.h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }} {...fadeUp}>{t.donatePower}</motion.h2>
          <motion.p className="mt-2 text-slate-600 max-w-2xl" {...fadeUp} transition={{ delay: 0.05 }}>{t.donateCopy}</motion.p>
          <motion.div className="mt-6 grid gap-4 md:grid-cols-3" {...fadeUp} transition={{ delay: 0.1 }}>
            {[
              { amt: "$10", use: "buys gloves & bags for a clean-up" },
              { amt: "$25", use: "funds a complete period-care kit" },
              { amt: "$50", use: "fills a family food bag" },
            ].map((c) => (
              <div key={c.amt} className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm hover:shadow-md transition">
                <div className="text-3xl font-black" style={{ color: theme.brand.primary }}>{c.amt}</div>
                <div className="mt-1 text-slate-600 text-sm">{c.use}</div>
              </div>
            ))}
          </motion.div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="https://gofund.me/3c1dbb426" className="animate-pulse">GoFundMe</Button>
            <Button href="mailto:bportunied@gmail.com?subject=Donation%20pledge" variant="outline">Email a pledge</Button>
          </div>

          {/* Optional GoFundMe iframe (can be swapped for official widget) */}
          <div className="mt-6 rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <iframe title="GoFundMe" src="https://www.gofundme.com/f/3c1dbb426/widget/medium" className="w-full" style={{ height: 340 }} />
          </div>
        </Section>
      </div>

      {/* Mission */}
      <Section id="mission" className="py-16">
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          <motion.div className="lg:col-span-1" {...fadeUp}>
            <h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }}>{t.missionTitle}</h2>
            <p className="mt-3 text-slate-600">{t.missionCopy}</p>
          </motion.div>
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {[
              { icon: <Recycle/>, title: "Clean & Green", text: "Neighborhood clean-ups, recycling education, and easy ways to live greener." },
              { icon: <Droplets/>, title: "Period & Hygiene Care", text: "Distribution of menstrual products and hygiene kits with dignity." },
              { icon: <Users/>, title: "Food Support", text: "Monthly food drives and partnerships to get groceries to families fast." },
              { icon: <Handshake/>, title: "Community & Business Collabs", text: "Partner with shops, schools, and orgs to scale impact together." },
              { icon: <Shield/>, title: "Safety & Wellness", text: "Street safety walks, by-stander awareness, and resource referrals." },
              { icon: <HeartHandshake/>, title: "Volunteer Hours", text: "Real, trackable hours for school + college apps via hands-on service." },
            ].map((c, i) => (
              <motion.div key={c.title} className="rounded-2xl p-5 bg-white shadow-sm border border-slate-200 hover:shadow-md transition" {...fadeUp} transition={{ delay: 0.05 * i }}>
                <div className="flex items-center gap-3 text-slate-700">
                  <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: theme.brand.primarySoft }}>
                    <span className="text-slate-700">{c.icon}</span>
                  </div>
                  <h3 className="font-bold">{c.title}</h3>
                </div>
                <p className="mt-2 text-slate-600">{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Services */}
      <div id="services" className="py-16" style={{ backgroundColor: theme.bg.band }}>
        <Section>
          <motion.h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }} {...fadeUp}>{t.servicesTitle}</motion.h2>
          <motion.p className="mt-2 text-slate-600 max-w-2xl" {...fadeUp} transition={{ delay: 0.05 }}>{t.servicesCopy}</motion.p>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Users/>, title: "Resource Navigation", text: "Help finding local food, housing, tutoring, and legal clinics." },
              { icon: <HeartHandshake/>, title: "Volunteer Matching", text: "Join clean-ups, distributions, and event teams — we track hours." },
              { icon: <Megaphone/>, title: "Community Workshops", text: "How-to sessions, youth forums, and quick action steps for neighbors." },
            ].map((s, i) => (
              <motion.div key={s.title} className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm hover:shadow-md transition" {...fadeUp} transition={{ delay: 0.05 * i }}>
                <div className="flex items-center gap-3 text-slate-700">
                  <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: theme.brand.primarySoft }}>{s.icon}</div>
                  <h3 className="font-bold">{s.title}</h3>
                </div>
                <p className="mt-2 text-slate-600">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>

      {/* Get Involved + Volunteer Form Embed */}
      <Section id="get-involved" className="py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div {...fadeUp}>
            <h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }}>{t.getInvolved}</h2>
            <p className="mt-2 text-slate-600">Join a clean-up, host a drive, share your skills, or collaborate as a business or school. We provide materials and brief training on site.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="mailto:bportunited@gmail.com">{t.volunteer}</Button>
              <Button href="mailto:bportunited@gmail.com?subject=Partnership" variant="outline">{t.partner}</Button>
            </div>
            <ul className="mt-6 list-disc pl-6 text-slate-700 space-y-1">
              <li>Verified volunteer hours for school and college applications</li>
              <li>High-school friendly roles • Family-friendly events</li>
              <li>Flexible commitments; no experience needed</li>
            </ul>
          </motion.div>
          <motion.div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5" {...fadeUp}>
            <h3 className="font-bold text-slate-800">{t.volunteerLive}</h3>
            <p className="text-sm text-slate-600 mt-1">{t.volunteerLiveNote}</p>
            {/* Replace the Google Form URL below with your live form link */}
            <div className="mt-3 aspect-[4/3] w-full overflow-hidden rounded-xl border">
              <iframe
                title="Volunteer Form"
                className="w-full h-full"
                src="https://docs.google.com/forms/d/e/1FAIpQLScDEMOFORM/viewform?embedded=true"
              >Loading…</iframe>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Events */}
      <div id="events" className="py-16" style={{ backgroundColor: theme.bg.band }}>
        <Section>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <motion.div {...fadeUp}>
              <h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }}>{t.eventsTitle}</h2>
              <p className="mt-2 text-slate-600">{t.eventsCopy}</p>
            </motion.div>
            <motion.div {...fadeUp}>
              <Button href="mailto:bportunited@gmail.com?subject=Subscribe" variant="outline">{t.joinEmail}</Button>
            </motion.div>
          </div>
        </Section>
      </div>

      {/* Contact with persistent storage (local preview) */}
      <Section id="contact" className="py-16">
        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div {...fadeUp}>
            <h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }}>{t.contactUs}</h2>
            <p className="mt-2 text-slate-600">{t.contactCopy}</p>
            <div className="mt-6 space-y-3 text-slate-700">
              <a href="mailto:bportunited@gmail.com" className="flex items-center gap-2 hover:underline"><Mail size={18}/> bportunited@gmail.com</a>
              <div className="flex items-start gap-2"><MapPin size={18}/><div>Bridgeport, Chicago, IL 60616</div></div>
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hover:bg-slate-50"><Instagram size={18}/> Instagram</a>
                <a href="#" className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hover:bg-slate-50"><Facebook size={18}/> Facebook</a>
                <a href="#" className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hover:bg-slate-50"><Twitter size={18}/> Twitter</a>
                <a href="#" className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border hover:bg-slate-50"><Droplets size={18}/> TikTok</a>
              </div>
            </div>
          </motion.div>

          {/* Live-saving form (localStorage demo). Swap to Apps Script / Airtable later. */}
          <motion.form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = String(data.get("name") || "").trim();
              const email = String(data.get("email") || "").trim();
              const msg = String(data.get("message") || "").trim();
              const row = { id: Date.now(), name, email, msg };
              setRows((r) => [row, ...r]);
              setSaved(true);
              e.currentTarget.reset();
              setTimeout(() => setSaved(false), 2000);
            }}
            className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6"
            {...fadeUp}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">{t.yourName}</label>
                <input name="name" required className="mt-1 w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2" style={{ borderColor: "#e2e8f0" }}/>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-700">{t.email}</label>
                <input name="email" type="email" required className="mt-1 w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2" style={{ borderColor: "#e2e8f0" }}/>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-semibold text-slate-700">{t.message}</label>
                <textarea name="message" rows={5} required className="mt-1 w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2" style={{ borderColor: "#e2e8f0" }} placeholder="Tell us how you’d like to help or what you need..."/>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <Button>{t.send}</Button>
              {saved && <span className="text-sm text-green-700">{t.contactSaved}</span>}
            </div>
            {/* Admin-only preview of locally saved submissions */}
            {rows.length > 0 && (
              <div className="mt-6 rounded-xl border bg-slate-50 p-3 text-sm text-slate-700">
                <div className="font-semibold mb-2">{t.submissions} ({rows.length})</div>
                <ul className="space-y-2 max-h-48 overflow-auto pr-2">
                  {rows.map((r) => (
                    <li key={r.id} className="bg-white border rounded-lg p-2">
                      <div className="font-semibold">{r.name} • <span className="text-slate-500">{r.email}</span></div>
                      <div className="text-slate-600">{r.msg}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.form>
        </div>
      </Section>

      {/* FAQ */}
      <div id="faq" className="py-16" style={{ backgroundColor: theme.bg.band }}>
        <Section>
          <motion.h2 className="text-2xl sm:text-3xl font-black" style={{ color: theme.brand.dark }} {...fadeUp}>{t.faq}</motion.h2>
          <div className="mt-6 grid md:grid-cols-2 gap-5">
            {[{ q: t.isFree, a: t.isFreeA },{ q: t.hours, a: t.hoursA },{ q: t.partnerQ, a: t.partnerA },{ q: t.translateQ, a: t.translateA }].map((item, i) => (
              <motion.div key={item.q} className="rounded-2xl bg-white border border-slate-200 p-5 hover:shadow-md" {...fadeUp} transition={{ delay: 0.05 * i }}>
                <div className="font-semibold text-slate-800">{item.q}</div>
                <div className="mt-2 text-slate-600">{item.a}</div>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>

      {/* Footer */}
      <footer className="pt-10 pb-20 border-t border-slate-200" style={{ backgroundColor: theme.bg.soft }}>
        <Section>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3">
                <img alt="BPORT United logo" src="/logo-bport.png" className="h-10 w-10 rounded-xl object-cover ring-2" style={{ ringColor: theme.brand.accent }} />
                <div className="text-lg font-extrabold" style={{ color: theme.brand.dark }}>BPORT United</div>
              </div>
              <p className="mt-3 text-slate-600 text-sm max-w-sm">Youth-led, neighbor-powered. We organize food & period-care distributions, clean-ups, and collaborations to make Bridgeport safer, greener, and more connected.</p>
            </div>
            <div>
              <div className="font-semibold text-slate-800">Quick Links</div>
              <ul className="mt-2 space-y-2 text-slate-600 text-sm">{nav.map((n) => (<li key={n.to}><a href={n.to} className="hover:underline">{n.label}</a></li>))}</ul>
            </div>
            <div>
              <div className="font-semibold text-slate-800">Contact</div>
              <ul className="mt-2 space-y-2 text-slate-600 text-sm">
                <li className="flex items-center gap-2"><Mail size={16}/> bportunited@gmail.com</li>
                <li className="flex items-start gap-2"><MapPin size={16}/><span>Bridgeport, Chicago, IL 60616</span></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-slate-800">Stay in the loop</div>
              <form onSubmit={(e) => { e.preventDefault(); window.location.href = 'mailto:bportunited@gmail.com?subject=Subscribe&body=Please add me to your list.'; }} className="mt-2 flex items-center gap-2">
                <input required type="email" placeholder="your@email.com" className="w-full rounded-xl border px-3 py-2"/>
                <Button>Join</Button>
              </form>
              <div className="mt-3 flex items-center gap-3 text-slate-600">
                <a href="#" aria-label="Instagram" className="hover:text-slate-800"><Instagram size={18}/></a>
                <a href="#" aria-label="Facebook" className="hover:text-slate-800"><Facebook size={18}/></a>
                <a href="#" aria-label="Twitter" className="hover:text-slate-800"><Twitter size={18}/></a>
                <a href="#" aria-label="TikTok" className="hover:text-slate-800"><Droplets size={18}/></a>
              </div>
            </div>
          </div>
          <div className="mt-10 text-xs text-slate-500">© {new Date().getFullYear()} BPORT United. All rights reserved.</div>
        </Section>
      </footer>
    </div>
  );
}
