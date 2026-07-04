"use client";

import { motion } from "framer-motion";
import { useI18n } from "./i18n-context";
import { locales } from "@/data/translations";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-1 p-0.5 rounded-full bg-white/50 backdrop-blur-sm border border-white/50">
      {locales.map((l) => (
        <button
          key={l.key}
          onClick={() => setLocale(l.key)}
          className={`relative px-2.5 py-1 rounded-full text-xs font-medium transition-colors duration-200
            ${
              locale === l.key
                ? "text-zinc-700"
                : "text-zinc-400 hover:text-zinc-500"
            }`}
        >
          {locale === l.key && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 bg-white/90 rounded-full shadow-[0_1px_3px_rgb(0,0,0,0.04)]"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{l.flag}&nbsp;{l.label}</span>
        </button>
      ))}
    </div>
  );
}
