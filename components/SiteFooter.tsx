import Link from "next/link";
import { Phone, ShieldCheck } from "lucide-react";
import { TEL_DISPLAY, TEL_HREF } from "@/lib/phone";

export function SiteFooter() {
  return (
    <footer className="bg-slate-900 px-4 py-12 text-slate-400">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div>
            <p className="text-lg font-bold text-white">LA Emergency Services</p>
            <p className="mt-1 text-sm">
              24/7 plumbing, electrical &amp; HVAC · Los Angeles area
            </p>
          </div>
          <a
            href={TEL_HREF}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-bold text-white hover:bg-orange-500 transition"
          >
            <Phone className="h-4 w-4" />
            {TEL_DISPLAY}
          </a>
        </div>

        <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-8 text-xs">
          <ShieldCheck className="h-4 w-4 text-teal-500" />
          <span>Licensed &amp; insured technicians · California</span>
          <span className="ml-auto">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
