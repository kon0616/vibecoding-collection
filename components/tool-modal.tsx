"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronRight,
  Wrench,
  Star,
  ExternalLink,
  Code2,
  Maximize2,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";
import type { Tool } from "@/data/tools";
import { useI18n } from "@/components/i18n-context";

interface ToolModalProps {
  tool: Tool | null;
  onClose: () => void;
}

const variantStyles: Record<
  Tool["variant"],
  {
    overlay: string;
    card: string;
    stepBg: string;
    tag: string;
    accent: string;
    btnBg: string;
    btnHover: string;
    btnText: string;
    btnOutline: string;
    galleryBorder: string;
    galleryShadow: string;
  }
> = {
  default: {
    overlay: "bg-[#F4F4F0]/80",
    card: "bg-white/90 backdrop-blur-2xl border-white/60 shadow-[0_32px_64px_rgb(0,0,0,0.06)]",
    stepBg: "bg-zinc-50/80",
    tag: "bg-zinc-100 text-zinc-600",
    accent: "text-zinc-700",
    btnBg: "bg-zinc-900",
    btnHover: "hover:bg-zinc-800",
    btnText: "text-white",
    btnOutline:
      "border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300",
    galleryBorder: "border-zinc-200/60",
    galleryShadow: "shadow-sm",
  },
  warm: {
    overlay: "bg-[#FDFBF7]/85",
    card: "bg-[#FDFBF7]/95 backdrop-blur-2xl border-amber-200/40 shadow-[0_32px_64px_rgb(180,140,100,0.1)]",
    stepBg: "bg-amber-50/60",
    tag: "bg-amber-100/60 text-amber-700/80",
    accent: "text-amber-800",
    btnBg: "bg-amber-800",
    btnHover: "hover:bg-amber-700",
    btnText: "text-amber-50",
    btnOutline:
      "border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300",
    galleryBorder: "border-amber-200/50",
    galleryShadow: "shadow-sm",
  },
  dark: {
    overlay: "bg-[#0d0d1a]/85",
    card: "bg-[#1a1a2e]/98 backdrop-blur-2xl border-violet-500/15 shadow-[0_32px_64px_rgb(60,20,100,0.25)]",
    stepBg: "bg-violet-500/5",
    tag: "bg-violet-500/10 text-violet-300",
    accent: "text-violet-200",
    btnBg: "bg-violet-500/20",
    btnHover: "hover:bg-violet-500/30",
    btnText: "text-violet-200",
    btnOutline:
      "border-violet-500/20 text-violet-300 hover:bg-violet-500/10 hover:border-violet-500/30",
    galleryBorder: "border-violet-500/15",
    galleryShadow: "shadow-[0_4px_16px_rgb(60,20,100,0.15)]",
  },
  dashboard: {
    overlay: "bg-[#0a0f1a]/85",
    card: "bg-[#0f172a]/98 backdrop-blur-2xl border-slate-700/30 shadow-[0_32px_64px_rgb(0,0,0,0.4)]",
    stepBg: "bg-slate-800/50",
    tag: "bg-blue-500/10 text-blue-300",
    accent: "text-slate-200",
    btnBg: "bg-blue-500/15",
    btnHover: "hover:bg-blue-500/25",
    btnText: "text-blue-200",
    btnOutline:
      "border-slate-600/30 text-slate-300 hover:bg-slate-700/30 hover:border-slate-500/40",
    galleryBorder: "border-slate-700/50",
    galleryShadow: "shadow-[0_4px_16px_rgb(0,0,0,0.3)]",
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2, delay: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] as const },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] as const },
  },
};

const stepVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.15 + i * 0.08,
      duration: 0.35,
      ease: [0, 0, 0.2, 1] as const,
    },
  }),
};

export default function ToolModal({ tool, onClose }: ToolModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { t } = useI18n();

  /* ---------- scroll-aware dot tracking ---------- */
  const handleGalleryScroll = useCallback(() => {
    const el = galleryRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    if (scrollWidth <= clientWidth) {
      setActiveDot(0);
      return;
    }
    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    const total = tool?.gallery.length ?? 1;
    const idx = Math.round(progress * (total - 1));
    setActiveDot(Math.min(idx, total - 1));
  }, [tool]);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      }
      if (lightboxIndex !== null && e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null && tool
            ? Math.min(prev + 1, tool.gallery.length - 1)
            : prev
        );
      }
      if (lightboxIndex !== null && e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null ? Math.max(prev - 1, 0) : prev
        );
      }
    };
    if (tool) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [tool, onClose, lightboxIndex]);

  if (!tool) return null;

  const s = variantStyles[tool.variant];
  const isDark = tool.variant === "dark" || tool.variant === "dashboard";
  const Icon = tool.icon;
  const hasGallery = tool.gallery.length > 0;

  return (
    <AnimatePresence>
      {tool && (
        <motion.div
          key="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 ${s.overlay} backdrop-blur-sm`}
        >
          <motion.div
            key="modal-card"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-[2rem] border ${s.card}`}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className={`absolute top-5 right-5 z-20 flex items-center justify-center w-9 h-9 rounded-full
                transition-colors duration-200
                ${isDark ? "bg-white/5 hover:bg-white/10 text-white/60" : "bg-black/3 hover:bg-black/8 text-zinc-500"}`}
            >
              <X size={16} />
            </button>

            {/* Scrollable content */}
            <div
              ref={scrollRef}
              className="overflow-y-auto max-h-[85vh] p-7 sm:p-9"
            >
              {/* ===== HEADER ===== */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className={`flex items-center justify-center w-14 h-14 rounded-2xl flex-shrink-0
                    ${tool.variant === "warm" ? "bg-amber-200/40" : ""}
                    ${tool.variant === "dark" ? "bg-violet-500/10" : ""}
                    ${tool.variant === "dashboard" ? "bg-blue-500/10" : ""}
                    ${tool.variant === "default" ? "bg-zinc-100/50" : ""}`}
                >
                  <Icon
                    size={26}
                    className={isDark ? "text-violet-300/80" : s.accent}
                  />
                </div>
                <div className="min-w-0">
                  <h2
                    className={`text-2xl font-semibold tracking-tight ${isDark ? "text-white" : "text-zinc-800"}`}
                  >
                    {tool.name}
                  </h2>
                  <p
                    className={`text-xs tracking-widest mt-0.5 ${isDark ? "text-violet-300/60" : "text-zinc-400"}`}
                  >
                    {tool.nameZh}
                  </p>
                </div>

                {/* Visit + GitHub buttons */}
                <div className="ml-auto flex-shrink-0 flex items-center gap-2">
                  {tool.link && (
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium
                        transition-all duration-200 active:scale-95
                        ${s.btnBg} ${s.btnHover} ${s.btnText}`}
                    >
                      <span className="hidden sm:inline">{t.visitTool}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {tool.github && (
                    <a
                      href={tool.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium
                        transition-all duration-200 active:scale-95 border ${s.btnOutline}`}
                    >
                      <Code2 size={13} />
                      <span className="hidden sm:inline">{t.sourceCode}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* ===== SLOGAN ===== */}
              <p
                className={`text-base leading-relaxed mb-4 ${isDark ? "text-violet-100/80" : "text-zinc-600"}`}
              >
                {tool.slogan}
              </p>

              {/* ===== TAGS ===== */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[0.7rem] font-medium px-3 py-1 rounded-full border ${s.tag}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* ===== DESCRIPTION ===== */}
              <p
                className={`text-sm leading-relaxed mb-7 ${isDark ? "text-slate-300" : "text-zinc-600"}`}
              >
                {tool.modalContent.description}
              </p>

              {/* ===== HORIZONTAL GALLERY ===== */}
              {hasGallery && (
                <div className="mb-7">
                  <div
                    ref={galleryRef}
                    onScroll={handleGalleryScroll}
                    className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2
                      [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                  >
                    {tool.gallery.map((img, i) => (
                      <div
                        key={img}
                        className={`group/item flex-shrink-0 snap-center overflow-hidden rounded-xl border
                          transition-transform duration-300 hover:scale-[1.02] cursor-pointer
                          ${s.galleryBorder} ${s.galleryShadow}`}
                        style={{ width: "min(75vw, 420px)" }}
                        onClick={() => setLightboxIndex(i)}
                      >
                        <div className="relative w-full h-48 sm:h-56">
                          <Image
                            src={img}
                            alt={`${tool.name} ${t.galleryAlt} ${i + 1}`}
                            fill
                            sizes="(max-width: 640px) 75vw, 420px"
                            className="object-cover"
                          />
                          {/* Enlarge icon on hover */}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover/item:bg-black/10 transition-colors duration-300">
                            <Maximize2
                              size={20}
                              className="text-white/0 group-hover/item:text-white/80 transition-all duration-300"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dot indicators */}
                  {tool.gallery.length > 1 && (
                    <div className="flex justify-center gap-1.5 mt-3">
                      {tool.gallery.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            const el = galleryRef.current;
                            if (!el) return;
                            const child = el.children[i] as HTMLElement;
                            child?.scrollIntoView({
                              behavior: "smooth",
                              inline: "center",
                            });
                          }}
                          className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                            i === activeDot
                              ? isDark
                                ? "bg-white/60 w-4"
                                : "bg-zinc-500 w-4"
                              : isDark
                                ? "bg-white/20"
                                : "bg-zinc-300"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ===== STEPS ===== */}
              <div className="mb-7">
                <h3
                  className={`flex items-center gap-2 text-sm font-semibold mb-4 tracking-wide ${isDark ? "text-white/90" : "text-zinc-700"}`}
                >
                  <ChevronRight size={14} />
                  {t.stepsTitle}
                </h3>
                <div className="space-y-3">
                  {tool.modalContent.steps.map((step, i) => (
                    <motion.div
                      key={step.title}
                      custom={i}
                      variants={stepVariants}
                      initial="hidden"
                      animate="visible"
                      className={`p-4 rounded-2xl border ${s.stepBg} ${isDark ? "border-white/5" : "border-black/3"}`}
                    >
                      <h4
                        className={`text-sm font-semibold mb-1 ${isDark ? "text-white/90" : "text-zinc-700"}`}
                      >
                        {step.title}
                      </h4>
                      <p
                        className={`text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-zinc-500"}`}
                      >
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ===== TECH STACK ===== */}
              <div className="mb-7">
                <h3
                  className={`flex items-center gap-2 text-sm font-semibold mb-3 tracking-wide ${isDark ? "text-white/90" : "text-zinc-700"}`}
                >
                  <Wrench size={14} />
                  {t.techStackTitle}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {tool.modalContent.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`text-[0.7rem] font-mono px-2.5 py-1 rounded-lg
                        ${isDark ? "bg-white/5 text-slate-300 border border-white/5" : "bg-zinc-100/70 text-zinc-600 border border-zinc-200/50"}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* ===== HIGHLIGHTS ===== */}
              <div>
                <h3
                  className={`flex items-center gap-2 text-sm font-semibold mb-3 tracking-wide ${isDark ? "text-white/90" : "text-zinc-700"}`}
                >
                  <Star size={14} />
                  {t.highlightsTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {tool.modalContent.highlights.map((h) => (
                    <div
                      key={h}
                      className={`flex items-start gap-2 p-3 rounded-xl
                        ${isDark ? "bg-white/3" : "bg-zinc-50/80"}`}
                    >
                      <span
                        className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isDark ? "bg-violet-400/60" : "bg-zinc-400"}`}
                      />
                      <span
                        className={`text-xs leading-relaxed ${isDark ? "text-slate-300" : "text-zinc-600"}`}
                      >
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ===== LIGHTBOX OVERLAY ===== */}
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                key="lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightboxIndex(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8"
              >
                {/* Close */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute top-5 right-5 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/70 transition-colors"
                >
                  <X size={18} />
                </button>

                {/* Prev */}
                {lightboxIndex > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(lightboxIndex - 1);
                    }}
                    className="absolute left-4 sm:left-6 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}

                {/* Image */}
                <motion.div
                  key={`lb-${lightboxIndex}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-[90vw] max-h-[85vh]"
                >
                  <Image
                    src={tool.gallery[lightboxIndex]}
                    alt={`${tool.name} ${t.galleryAlt} ${lightboxIndex + 1}`}
                    width={1400}
                    height={900}
                    className="object-contain max-h-[85vh] rounded-xl"
                    style={{ width: "auto", height: "auto" }}
                  />
                </motion.div>

                {/* Next */}
                {lightboxIndex < tool.gallery.length - 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(lightboxIndex + 1);
                    }}
                    className="absolute right-4 sm:right-6 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
                  >
                    <ChevronRightIcon size={20} />
                  </button>
                )}

                {/* Dot counter */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <span className="text-white/60 text-xs font-mono">
                    {lightboxIndex + 1} / {tool.gallery.length}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
