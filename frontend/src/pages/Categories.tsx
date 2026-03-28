import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteFooter from "../components/SiteFooter";
import SiteNav from "../components/SiteNav";

const categories = [
  { label: "Education & Grants", emoji: "🎓" },
  { label: "Women Empowerment", emoji: "👩" },
  { label: "Farmer Welfare", emoji: "👨‍🌾" },
  { label: "Employment & Skills", emoji: "💼", featured: true },
  { label: "Health & Ayushman", emoji: "🏥" },
  { label: "Housing For All", emoji: "🏠" },
  { label: "Social Security", emoji: "👴" },
  { label: "Startup Support", emoji: "🚀" },
];

export default function Categories() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteNav variant="marketing" />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Eligibility Categories
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            From financial aid to educational grants, explore what you are entitled to.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to="/scan"
                className={`flex min-h-[180px] flex-col items-center justify-center rounded-[2rem] border p-8 text-center shadow-sm transition hover:shadow-lg ${
                  c.featured
                    ? "border-blue-500 bg-blue-600 text-white shadow-blue-600/20 ring-2 ring-blue-500/30"
                    : "border-slate-100 bg-white hover:border-slate-200"
                }`}
              >
                <span className="text-5xl" role="img" aria-hidden>
                  {c.emoji}
                </span>
                <p
                  className={`mt-4 text-xs font-bold tracking-wide sm:text-sm ${
                    c.featured ? "text-white" : "text-slate-900"
                  }`}
                >
                  {c.label.toUpperCase()}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <Link
            to="/scan"
            className="inline-flex rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Start your eligibility scan
          </Link>
        </motion.div>
      </main>
      <SiteFooter />
    </div>
  );
}
