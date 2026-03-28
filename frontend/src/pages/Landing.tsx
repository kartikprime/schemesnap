import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { FormEvent, ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  IndianRupee,
  Link2,
  RefreshCw,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { useState } from "react";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5 },
};

const testimonials = [
  {
    quote: "Found PM-KISAN and health coverage options I never knew I qualified for.",
    who: "— RAJESH K., FARMER",
  },
  {
    quote: "Clear steps and official links — no middlemen, just straight to the portal.",
    who: "— PRIYA S., STUDENT",
  },
  {
    quote: "Compared two housing schemes side-by-side and picked the right one for my family.",
    who: "— ANIL M., CONSTRUCTION WORKER",
  },
  {
    quote: "The AI assistant explained documents in simple language before I applied.",
    who: "— SUNITA D., SHOP OWNER",
  },
];

const features: {
  title: string;
  desc: string;
  iconBg: string;
  learnMore?: boolean;
  renderIcon: () => ReactNode;
}[] = [
  {
    iconBg: "bg-amber-100 text-amber-600",
    title: "Personalized Scheme Matching",
    desc: "Get schemes curated specifically for your profile.",
    renderIcon: () => <Sparkles className="h-7 w-7" />,
  },
  {
    iconBg: "bg-violet-100 text-violet-600",
    title: "Official Application Portal Links",
    desc: "No more hunting for the right website.",
    renderIcon: () => <Link2 className="h-7 w-7" />,
  },
  {
    iconBg: "bg-sky-100 text-sky-600",
    title: "Simplified Language",
    desc: "Complex policy jargon converted to simple steps.",
    renderIcon: () => <BookOpen className="h-7 w-7" />,
  },
  {
    iconBg: "bg-blue-100 text-blue-600",
    title: "Daily Policy Updates",
    desc: "Never miss a new grant or scholarship announcement.",
    renderIcon: () => <RefreshCw className="h-7 w-7" />,
  },
  {
    iconBg: "bg-blue-600 text-white",
    title: "Free & Unbiased",
    desc: "A purely citizen-focused welfare discovery tool.",
    renderIcon: () => <span className="text-xs font-black">FREE</span>,
  },
  {
    iconBg: "bg-slate-200 text-slate-700",
    title: "Cross-State Coverage",
    desc: "Unified access to all 28 States and 8 UTs.",
    learnMore: true,
    renderIcon: () => <span className="text-sm font-bold">IN</span>,
  },
];

const purpleFeatures = [
  { icon: Bot, title: "AI-Powered Matching", desc: "Profile-aware recommendations in seconds." },
  { icon: Zap, title: "Real-time Alerts", desc: "Stay informed when new schemes match you." },
  { icon: IndianRupee, title: "DBT Tracking", desc: "Understand direct benefit pathways clearly." },
  { icon: Shield, title: "Secure & Private", desc: "Your data is used only to improve your matches." },
];

export default function Landing() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteNav variant="marketing" />

      <section className="mx-auto max-w-5xl px-4 pb-16 pt-12 text-center sm:px-6 lg:px-8 lg:pt-20">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
        >
          Direct Welfare. Zero Middlemen.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl"
        >
          Our platform utilizes advanced AI to analyze thousands of policy documents, bringing the most relevant{" "}
          <span className="font-semibold text-blue-600">financial aid and social security</span> directly to your
          fingertips.
        </motion.p>
      </section>

      <section id="about" className="border-y border-slate-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-slate-900">Scheme</span>
              <span className="text-blue-600">Snap</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-xl font-semibold text-slate-800 sm:text-2xl">
              Your Digital Bridge to <span className="text-blue-600">Direct Benefit Transfers</span> and Welfare.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Empowering citizens through instant discovery of Central and State schemes. Simplified for students,
              farmers, and workers.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/scan"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
              >
                Get Started Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
              >
                View All Categories
              </Link>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="mt-24 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-slate-500">WHY CHOOSE SCHEMESNAP?</p>
            <p className="mx-auto mt-3 max-w-xl text-lg text-slate-600">
              Designed to make government benefits accessible to everyone.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-md"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${f.iconBg}`}>
                  {f.renderIcon()}
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                {f.learnMore && (
                  <Link to="/categories" className="mt-4 inline-block text-sm font-semibold text-blue-600">
                    LEARN MORE →
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-violet-600 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <span className="inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-[10px] font-bold tracking-[0.2em]">
              WHY SCHEMESNAP?
            </span>
            <h2 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">Empowering Every Citizen.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {purpleFeatures.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
                >
                  <Icon className="h-8 w-8 text-white/90" />
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-violet-100">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-lg font-bold">
                S
              </div>
              <h3 className="mt-3 font-bold">Official Support</h3>
              <a href="mailto:helpdeskschemesnap@gmail.com" className="mt-1 text-sm text-violet-100 underline">
                helpdeskschemesnap@gmail.com
              </a>
            </div>
          </div>

          <div id="subscribe" className="scroll-mt-28">
            <h2 className="text-3xl font-bold sm:text-4xl">Join the Digital Welfare Revolution.</h2>
            <p className="mt-4 text-violet-100">
              Enter your email to receive weekly digests of new opportunities and policy changes.
            </p>
            <form onSubmit={onSubscribe} className="mt-8 space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@example.com"
                className="w-full rounded-2xl border-0 px-5 py-4 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-4 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                SUBSCRIBE NOW
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {submitted && (
              <p className="mt-4 text-sm font-medium text-white">Thanks — you&apos;re on the list.</p>
            )}
            <p className="mt-6 text-[10px] font-bold tracking-[0.15em] text-violet-200">
              NO SPAM. JUST WELFARE. UNSUBSCRIBE ANYTIME.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-black py-20 text-yellow-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p {...fadeUp} className="text-center text-xs font-bold tracking-[0.25em]">
            PUBLIC RECOGNITION
          </motion.p>
          <motion.h2
            {...fadeUp}
            className="mt-4 text-center text-3xl font-black uppercase tracking-tight sm:text-4xl lg:text-5xl"
          >
            Voices of Empowered Citizens
          </motion.h2>
          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border-l-4 border-yellow-400 pl-6"
              >
                <p className="text-lg font-bold leading-snug text-yellow-400 sm:text-xl">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4 text-sm font-medium text-white">{t.who}</footer>
              </motion.blockquote>
            ))}
          </div>
          <motion.div {...fadeUp} className="mt-14 flex justify-center">
            <Link
              to="/scan"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-10 py-4 text-sm font-bold text-black transition hover:bg-yellow-300"
            >
              JOIN THOUSANDS OF BENEFICIARIES
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
