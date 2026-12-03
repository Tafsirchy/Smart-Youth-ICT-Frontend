"use client";

import { motion } from "framer-motion";
import {
  IoHardwareChipOutline,
  IoShieldCheckmarkOutline,
  IoCheckmarkCircleOutline,
  IoStatsChartOutline,
  IoLayersOutline,
  IoFlashOutline,
} from "react-icons/io5";

export default function ServiceTechnicalSpecsSection({
  manifest = [],
  roi = [],
  checklist = [],
  phases = [],
  extraInfo = {},
  title = "Technical Blueprint & Architecture Specifications",
  subtitle = "Engineered against rigorous enterprise standards to guarantee sub-100ms response times, zero-downtime reliability, and complete intellectual property ownership.",
}) {
  const hasManifest = manifest && manifest.length > 0;
  const hasRoi = roi && roi.length > 0;
  const hasChecklist = checklist && checklist.length > 0;
  const hasPhases = phases && phases.length > 0;

  if (!hasManifest && !hasRoi && !hasChecklist && !hasPhases) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="container-custom py-6 sm:py-7"
    >
      {/* ── Section Header ── */}
      <div className="text-center max-w-xl mx-auto mb-6">
        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-1">
          Engineering Specifications
        </span>
        <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 leading-[1.2] m-0">
          {title}
        </h2>
        <p className="text-slate-500 text-xs sm:text-sm leading-[1.6] max-w-lg mx-auto m-0 mt-1 font-normal">
          {subtitle}
        </p>
      </div>

      {/* ── Row 1: Infrastructure Manifest & Strategic ROI KPIs ── */}
      {(hasManifest || hasRoi) && (
        <div className="grid lg:grid-cols-2 gap-2.5 sm:gap-3 mb-3">
          {/* Technical Infrastructure Manifest */}
          {hasManifest && (
            <div className="bg-slate-50/80 border border-slate-200/90 rounded-xl p-3.5 sm:p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="w-7 h-7 bg-emerald-50 border border-emerald-100 rounded flex items-center justify-center text-emerald-600 shrink-0">
                    <IoHardwareChipOutline size={15} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wider leading-[1.4] m-0">
                    Infrastructure Manifest
                  </h3>
                </div>

                <div className="divide-y divide-slate-200/70">
                  {manifest.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-1.5 text-xs">
                      <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] leading-[1.4]">
                        {item.label}
                      </span>
                      <span className="font-bold text-slate-900 text-right font-mono text-[11px] leading-[1.4]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {extraInfo?.title && (
                <div className="mt-2.5 p-2 bg-white border border-slate-200/80 rounded-lg flex items-center gap-2">
                  <IoShieldCheckmarkOutline className="text-emerald-600 text-base shrink-0" />
                  <div>
                    <p className="text-[10px] font-black uppercase text-emerald-700 leading-[1.3] m-0">
                      {extraInfo.securityBadge || "Security Protocol"}
                    </p>
                    <p className="text-xs font-bold text-slate-800 leading-[1.3] m-0">
                      {extraInfo.securityValue || extraInfo.title}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ROI & Measured Impact */}
          {hasRoi && (
            <div className="space-y-2 flex flex-col justify-between">
              {roi.map((spec, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200/90 rounded-xl p-3 sm:p-3.5 hover:border-slate-300 transition-colors shadow-xs"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-[1.4] uppercase m-0">
                      {spec.title || spec.group || "Performance Matrix"}
                    </h4>
                    <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded leading-[1.4]">
                      MEASURED KPI
                    </span>
                  </div>
                  {spec.desc && (
                    <p className="text-slate-600 text-xs leading-[1.6] mb-2 m-0">
                      {spec.desc}
                    </p>
                  )}
                  {spec.features && spec.features.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {spec.features.map((f, fi) => (
                        <span
                          key={fi}
                          className="px-2 py-0.5 bg-slate-50 border border-slate-200/80 text-[10px] font-bold text-slate-600 rounded leading-[1.4]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                  {spec.items && spec.items.length > 0 && (
                    <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                      {spec.items.map((it, ii) => (
                        <div key={ii} className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold leading-[1.4]">
                          <IoCheckmarkCircleOutline className="text-emerald-600 text-sm shrink-0" />
                          <span>{it}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Row 2: Execution Phases (if available) ── */}
      {hasPhases && (
        <div className="mb-3 bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4">
          <div className="mb-3 text-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-0.5">
              Implementation Lifecycle
            </span>
            <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-[1.3] m-0">
              Phased Execution &amp; Milestones
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {phases.map((ph, pi) => (
              <div key={pi} className="p-2.5 bg-slate-50/70 border border-slate-200/70 rounded-lg text-center">
                <span className="text-[10px] font-mono font-black text-emerald-600 leading-[1.4] block mb-0.5">
                  PHASE {ph.step || String(pi + 1).padStart(2, "0")}
                </span>
                <h5 className="text-xs font-bold text-slate-900 leading-[1.4] m-0">
                  {ph.stage || ph.t || ph.title}
                </h5>
                <p className="text-slate-500 text-[11px] leading-[1.5] mt-1 m-0">
                  {ph.action || ph.d || ph.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Row 3: Quality Handover Deliverables Checklist ── */}
      {hasChecklist && (
        <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4">
          <div className="mb-3 text-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 leading-[1.4] block mb-0.5">
              Handover Protocol
            </span>
            <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-[1.3] m-0">
              Production Deliverables &amp; Quality Checklist
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {checklist.map((item, i) => (
              <div
                key={i}
                className="p-2.5 bg-slate-50/70 border border-slate-200/70 rounded-lg flex items-start gap-2"
              >
                <IoCheckmarkCircleOutline className="text-emerald-600 text-base shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 leading-[1.4] m-0">
                    {item.t || item.title}
                  </h5>
                  <p className="text-slate-500 text-[11px] leading-[1.5] mt-0.5 m-0">
                    {item.d || item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
