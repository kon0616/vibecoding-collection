"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Locale } from "@/data/translations";
import { uiText, toolText } from "@/data/translations";
import type { Tool } from "@/data/tools";

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: typeof uiText.zh;
  translateTool: (tool: Tool) => Tool;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("zh");

  const t = uiText[locale];

  const translateTool = useCallback(
    (tool: Tool): Tool => {
      const texts = toolText[tool.id]?.[locale];
      if (!texts) return tool;
      return {
        ...tool,
        nameZh: texts.nameZh,
        slogan: texts.slogan,
        tags: texts.tags,
        modalContent: {
          ...tool.modalContent,
          description: texts.modalDescription,
          steps: texts.steps,
          highlights: texts.highlights,
        },
      };
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, translateTool }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
