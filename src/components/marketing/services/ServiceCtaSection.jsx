"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  IoRocketOutline,
  IoArrowForwardOutline,
  IoCheckmarkCircleOutline,
  IoSparklesOutline,
} from "react-icons/io5";

export default function ServiceCtaSection({
  badge = "Discovery Protocol",
  title = "Ready to Build or Scale Your Platform?",
  subtitle = "Schedule a confidential 30-minute discovery session with our senior systems architects to scope your roadmap, architecture, and timeline.",
  buttonText = "Consult Senior Architect",
  secondaryText = "Explore All Services",
  secondaryHref = "/services",
  onConsult,
  trustPoints = [
    "30-Min Discovery Session",
    "Zero Commitment Required",
    "Direct Senior Architect Access",
  ],
}) {
  return (
    <div className="container-custom pb-10 pt-4">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50/95 via-emerald-50/20 to-slate-50/95 border border-slate-200/90 p-6 sm:p-10 shadow-xs"
      >
        {/* Eye-Smoothing Ambient Background Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#0F172A05_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center text-center">
          {/* Centered Pulse Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-emerald-200/90 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-full shadow-xs mb-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="leading-[1.4]">{badge}</span>
          </div>

          {/* Centered Heading */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight leading-[1.25] mb-2.5 max-w-lg m-0">
            {title}
          </h3>

          {/* Centered Subtitle */}
          <p className="text-slate-500 text-xs sm:text-sm leading-[1.65] max-w-md mb-5 m-0 font-normal">
            {subtitle}
          </p>

          {/* Centered Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onConsult}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm hover:shadow-md flex items-center gap-2 group cursor-pointer leading-[1.4]"
            >
              <span>{buttonText}</span>
              <IoArrowForwardOutline
                size={14}
                className="text-emerald-400 group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            {secondaryHref && (
              <Link
                href={secondaryHref}
                className="px-5 py-2.5 bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 border border-slate-200/90 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs hover:border-slate-300 text-center leading-[1.4]"
              >
                {secondaryText}
              </Link>
            )}
          </div>

          {/* Centered Authority Trust Chips */}
          {trustPoints && trustPoints.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mt-6 pt-5 border-t border-slate-200/70 text-[11px] font-medium text-slate-500 w-full">
              {trustPoints.map((point, idx) => (
                <div key={idx} className="flex items-center gap-1.5 leading-[1.4]">
                  <IoCheckmarkCircleOutline className="text-emerald-600 text-sm shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}