import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                S
              </span>
              <span className="text-lg font-bold text-slate-900">
                Scheme<span className="text-blue-600">Snap</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              We leverage AI and real-time data to connect Indian citizens with life-changing government welfare.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[0.15em] text-slate-900">HELP &amp; SUPPORT</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-blue-600" />
                <a href="mailto:helpdeskschemesnap@gmail.com" className="hover:text-slate-900">
                  helpdeskschemesnap@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-blue-600" />
                <span>1800-XXX-XXXX (placeholder)</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-[0.15em] text-slate-900">LED BY</h3>
            <ol className="mt-4 list-none space-y-2 text-sm font-semibold tracking-wide text-slate-800">
              <li>
                <span className="mr-2 font-bold text-blue-600">1.</span>KARTIK YADAV
              </li>
              <li>
                <span className="mr-2 font-bold text-blue-600">2.</span>DIVYAM KUMAR
              </li>
              <li>
                <span className="mr-2 font-bold text-blue-600">3.</span>HEMRAJ
              </li>
            </ol>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 SCHEMESNAP. DIGITAL WELFARE INITIATIVE.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/#subscribe" className="font-semibold text-purple-600 hover:text-purple-700">
              SUBSCRIBE
            </Link>
            <a href="#" className="font-semibold text-purple-600 hover:text-purple-700">
              PRIVACY
            </a>
            <a href="#" className="font-semibold text-purple-600 hover:text-purple-700">
              SECURITY
            </a>
            <a href="#" className="font-semibold text-purple-600 hover:text-purple-700">
              TERMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
