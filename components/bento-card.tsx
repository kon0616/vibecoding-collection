"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Tool } from "@/data/tools";

interface BentoCardProps {
  tool: Tool;
  onClick: () => void;
}

const variantStyles: Record<
  Tool["variant"],
  {
    card: string;
    icon: string;
    tag: string;
    text: string;
    subtitle: string;
    gradientFrom: string;
  }
> = {
  default: {
    card: "bg-white/60 backdrop-blur-xl border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_16px_48px_rgb(0,0,0,0.06)]",
    icon: "text-zinc-500",
    tag: "bg-zinc-100/70 text-zinc-500 border-zinc-200/50",
    text: "text-zinc-800",
    subtitle: "text-zinc-500",
    gradientFrom: "from-white/5 via-white/40 to-white/90",
  },
  warm: {
    card: "bg-[#FDFBF7]/90 backdrop-blur-xl border-amber-200/30 shadow-[0_8px_30px_rgb(180,140,100,0.06)] hover:shadow-[0_16px_48px_rgb(180,140,100,0.12)]",
    icon: "text-amber-700/60",
    tag: "bg-amber-100/50 text-amber-700/70 border-amber-200/40",
    text: "text-amber-950",
    subtitle: "text-amber-700/60",
    gradientFrom: "from-[#FDFBF7]/5 via-[#FDFBF7]/50 to-[#FDFBF7]/95",
  },
  dark: {
    card: "bg-[#1a1a2e]/90 backdrop-blur-xl border-violet-500/10 shadow-[0_8px_30px_rgb(80,40,120,0.15)] hover:shadow-[0_16px_48px_rgb(100,60,160,0.25)]",
    icon: "text-violet-300/80",
    tag: "bg-violet-500/10 text-violet-300/80 border-violet-500/15",
    text: "text-violet-50",
    subtitle: "text-violet-300/60",
    gradientFrom:
      "from-[#1a1a2e]/5 via-[#1a1a2e]/50 to-[#1a1a2e]/95",
  },
  dashboard: {
    card: "bg-[#0f172a]/95 backdrop-blur-xl border-slate-700/30 shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgb(0,0,0,0.35)]",
    icon: "text-blue-400/80",
    tag: "bg-blue-500/10 text-blue-300/80 border-blue-500/15",
    text: "text-slate-100",
    subtitle: "text-slate-400",
    gradientFrom:
      "from-[#0f172a]/5 via-[#0f172a]/50 to-[#0f172a]/95",
  },
};

const cardAnimation = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.23, 1, 0.32, 1] as const,
    },
  },
};

/** Decide how tall the image area should be based on card dimensions */
function imageHeightClass(rowSpan: number, colSpan: number): string {
  if (rowSpan === 2 && colSpan === 2) return "h-[55%]"; // 2×2 large card
  if (rowSpan === 2) return "h-[40%]"; // 1×2 tall card
  if (colSpan === 2) return "h-[48%]"; // 2×1 wide card
  return "h-[38%]"; // 1×1 small card
}

export default function BentoCard({ tool, onClick }: BentoCardProps) {
  const s = variantStyles[tool.variant];
  const Icon = tool.icon;
  const AccentIcon = tool.accentIcon;
  const imgH = imageHeightClass(tool.rowSpan, tool.colSpan);

  return (
    <motion.button
      variants={cardAnimation}
      whileHover={{
        y: -4,
        transition: { duration: 0.25, ease: [0, 0, 0.2, 1] as const },
      }}
      whileTap={{ scale: 0.985, transition: { duration: 0.1 } }}
      onClick={onClick}
      className={`group relative flex flex-col items-stretch text-left w-full h-full
        rounded-[2rem] border cursor-pointer overflow-hidden
        transition-colors duration-300
        ${s.card}`}
      style={{
        minHeight: tool.rowSpan === 2 ? "360px" : "180px",
      }}
    >
      {/* ====== TEXT CONTENT AREA ====== */}
      <div
        className={`relative z-10 flex flex-col flex-shrink-0
          ${tool.rowSpan === 2 && tool.colSpan === 2 ? "px-7 pt-7 pb-2" : ""}
          ${tool.rowSpan === 2 && tool.colSpan === 1 ? "px-5 pt-5 pb-2" : ""}
          ${tool.rowSpan === 1 && tool.colSpan === 2 ? "px-7 pt-7 pb-2" : ""}
          ${tool.rowSpan === 1 && tool.colSpan === 1 ? "px-5 pt-5 pb-2" : ""}`}
      >
        {/* Icon area */}
        <div className="relative mb-3 flex items-center gap-3">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-2xl
              ${tool.variant === "warm" ? "bg-amber-200/40" : ""}
              ${tool.variant === "dark" ? "bg-violet-500/10" : ""}
              ${tool.variant === "dashboard" ? "bg-blue-500/10" : ""}
              ${tool.variant === "default" ? "bg-zinc-100/50" : ""}`}
          >
            <Icon
              size={20}
              className={`${s.icon} transition-transform duration-300 group-hover:scale-110`}
            />
          </div>

          {tool.variant === "warm" && (
            <AccentIcon
              size={15}
              className="text-amber-400/50 -ml-1 mt-1 transition-all duration-500 group-hover:rotate-12 group-hover:text-amber-500/70"
            />
          )}
          {tool.variant === "dark" && (
            <div className="absolute -inset-4 rounded-full bg-violet-500/5 animate-breathe pointer-events-none" />
          )}
          {tool.variant === "dashboard" && (
            <div className="flex gap-1.5 ml-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/40" />
            </div>
          )}
        </div>

        {/* Tool name */}
        <h3
          className={`text-base sm:text-lg font-semibold tracking-tight mb-1 ${s.text}`}
        >
          {tool.name}
        </h3>
        <p
          className={`text-[0.65rem] uppercase tracking-widest mb-2 ${s.subtitle}`}
        >
          {tool.nameZh}
        </p>

        {/* Slogan */}
        <p
          className={`text-xs leading-relaxed ${s.subtitle}`}
          style={{
            display: "-webkit-box",
            WebkitLineClamp:
              tool.rowSpan === 2 && tool.colSpan === 2 ? 3 : 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {tool.slogan}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {tool.tags.map((tag) => (
            <span
              key={tag}
              className={`text-[0.6rem] font-medium px-2 py-0.5 rounded-full border ${s.tag}
                transition-all duration-300 group-hover:scale-[1.02]`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ====== COVER IMAGE AREA (hidden on dark cards) ====== */}
      {tool.variant !== "dark" && (
        <div className={`relative mt-auto w-full overflow-hidden ${imgH}`}>
          {/* Gradient mask for text readability */}
          <div
            className={`absolute inset-x-0 top-0 h-16 z-[5] bg-gradient-to-b ${s.gradientFrom} pointer-events-none`}
          />

        <Image
          src={tool.coverImage}
          alt={`${tool.name} 截图`}
          fill
          sizes={
            tool.colSpan === 2 && tool.rowSpan === 2
              ? "(max-width: 768px) 100vw, 50vw"
              : tool.colSpan === 2
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 25vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Bottom fade for image */}
        <div
          className={`absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t ${s.gradientFrom} pointer-events-none z-[5]`}
        />
      </div>
      )}

      {/* ====== DECORATIVE OVERLAYS ====== */}

      {/* Sprout animation for Brainstorm Garden */}
      {tool.id === "brainstorm-garden" && (
        <div className="absolute top-5 right-5 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <tool.accentIcon
            size={22}
            className="text-emerald-400/60 animate-sprout"
          />
        </div>
      )}

      {/* Subtle corner shimmer for dark cards */}
      {tool.variant === "dark" && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-violet-400/5 to-transparent rounded-tr-[2rem] pointer-events-none z-10" />
      )}
    </motion.button>
  );
}
