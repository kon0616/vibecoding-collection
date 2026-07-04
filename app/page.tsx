"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { tools, type Tool } from "@/data/tools";
import { useI18n } from "@/components/i18n-context";
import LanguageSwitcher from "@/components/language-switcher";
import BentoCard from "@/components/bento-card";
import ToolModal from "@/components/tool-modal";

const headerVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.15 },
  },
};

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const { t, translateTool } = useI18n();

  /* Translate all tools once at page level */
  const translatedTools = tools.map(translateTool);

  return (
    <div className="min-h-screen" style={{ background: "#f4f4f0" }}>
      {/* Container */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        {/* ========== HEADER ========== */}
        <motion.header
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          {/* Top row: tag + language switcher */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/50 backdrop-blur-sm border border-white/50">
                <Sparkles size={16} className="text-amber-500/70" />
              </div>
              <span className="text-[0.7rem] font-medium tracking-[0.2em] text-zinc-400 uppercase">
                {t.headerTag}
              </span>
            </div>
            <LanguageSwitcher />
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-800 mb-5 leading-[1.15]">
            {t.headerTitle1}
            <br />
            <span className="text-zinc-400">{t.headerTitle2}</span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-500">
            {t.headerSubtitle}
          </p>
        </motion.header>

        {/* ========== BENTO GRID ========== */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {/* ===== Taiwan Culture Map (2×2) ===== */}
          <div className="md:col-span-2 md:row-span-2">
            <BentoCard
              tool={translatedTools[0]}
              onClick={() => setSelectedTool(translatedTools[0])}
            />
          </div>

          {/* ===== Neuro Dashboard (1×2) ===== */}
          <div className="md:col-span-1 md:row-span-2">
            <BentoCard
              tool={translatedTools[2]}
              onClick={() => setSelectedTool(translatedTools[2])}
            />
          </div>

          {/* ===== Brainstorm Garden (1×1) ===== */}
          <div className="md:col-span-1 md:row-span-1">
            <BentoCard
              tool={translatedTools[3]}
              onClick={() => setSelectedTool(translatedTools[3])}
            />
          </div>

          {/* ===== Sparkle Log (1×1) ===== */}
          <div className="md:col-span-1 md:row-span-1">
            <BentoCard
              tool={translatedTools[5]}
              onClick={() => setSelectedTool(translatedTools[5])}
            />
          </div>

          {/* ===== Nightfall Reverie (2×1) ===== */}
          <div className="md:col-span-2 md:row-span-1">
            <BentoCard
              tool={translatedTools[1]}
              onClick={() => setSelectedTool(translatedTools[1])}
            />
          </div>

          {/* ===== Quick Start (1×1) ===== */}
          <div className="md:col-span-1 md:row-span-1">
            <BentoCard
              tool={translatedTools[6]}
              onClick={() => setSelectedTool(translatedTools[6])}
            />
          </div>

          {/* ===== Context Analysis (1×1) ===== */}
          <div className="md:col-span-1 md:row-span-1">
            <BentoCard
              tool={translatedTools[8]}
              onClick={() => setSelectedTool(translatedTools[8])}
            />
          </div>

          {/* ===== Continuity (2×1) ===== */}
          <div className="md:col-span-2 md:row-span-1">
            <BentoCard
              tool={translatedTools[4]}
              onClick={() => setSelectedTool(translatedTools[4])}
            />
          </div>

          {/* ===== Reading Universe (2×1) ===== */}
          <div className="md:col-span-2 md:row-span-1">
            <BentoCard
              tool={translatedTools[7]}
              onClick={() => setSelectedTool(translatedTools[7])}
            />
          </div>
        </motion.div>

        {/* ========== FOOTER ========== */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-16 sm:mt-20 text-center"
        >
          <p className="text-xs text-zinc-400/70 tracking-wide">
            {t.footerText} · © {new Date().getFullYear()}
          </p>
        </motion.footer>
      </div>

      {/* ========== MODAL ========== */}
      <ToolModal
        tool={selectedTool}
        onClose={() => setSelectedTool(null)}
      />
    </div>
  );
}
