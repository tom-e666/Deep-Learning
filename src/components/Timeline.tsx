"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Milestone {
  id: string;
  time: string;
  titleKey: string;
}

const milestones: Milestone[] = [
  { id: "winter", time: "Before 1980s", titleKey: "winter_title" },
  { id: "uat", time: "1989 - 1991", titleKey: "uat_title" },
  { id: "manifold", time: "Early 2000s", titleKey: "manifold_title" },
  { id: "alexnet", time: "2012", titleKey: "alexnet_title" },
  { id: "arch", time: "Present", titleKey: "arch_title" },
];

export const Timeline: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeId, setActiveId] = useState<string>("winter");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Detect section in the middle of the viewport
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, observerOptions);

    milestones.forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [language]); // Re-observe if language changes since content height might adjust

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside className="w-full md:w-64 border-r border-neutral-100 dark:border-neutral-900 bg-white dark:bg-black md:sticky md:top-0 md:h-screen p-6 flex flex-col justify-between shrink-0">
      <div className="flex flex-col flex-1">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-sm font-bold tracking-tight text-neutral-900 dark:text-neutral-50 uppercase font-sans">
            Deep Learning Timeline
          </h1>
          <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase mt-1 block">
            {t("subtitle")}
          </span>
        </div>

        {/* Timeline Path */}
        <nav className="relative flex flex-col gap-6 ml-2 my-auto pl-4 border-l border-neutral-200 dark:border-neutral-800">
          {milestones.map((m) => {
            const isActive = activeId === m.id;
            return (
              <button
                key={m.id}
                onClick={() => scrollToSection(m.id)}
                className="group relative flex flex-col items-start text-left focus:outline-none transition-all py-1"
              >
                {/* Dot indicator */}
                <div
                  className={`absolute -left-[21.5px] top-[7px] w-2.5 h-2.5 rounded-full border bg-white dark:bg-black transition-all ${
                    isActive
                      ? "border-black dark:border-white scale-125 bg-black dark:bg-white ring-4 ring-neutral-100 dark:ring-neutral-900"
                      : "border-neutral-300 dark:border-neutral-700 group-hover:border-neutral-500"
                  }`}
                />
                
                {/* Text info */}
                <span
                  className={`text-[10px] font-mono leading-none transition-colors ${
                    isActive ? "text-black dark:text-white font-semibold" : "text-neutral-400"
                  }`}
                >
                  {t(m.id + "_time")}
                </span>
                <span
                  className={`text-xs mt-1 transition-colors ${
                    isActive
                      ? "text-black dark:text-white font-bold"
                      : "text-neutral-500 group-hover:text-neutral-800 dark:group-hover:text-neutral-300"
                  }`}
                >
                  {t(m.titleKey).replace(/^\d+\.\s*/, "")}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Language Switcher */}
      <div className="mt-8 border-t border-neutral-100 dark:border-neutral-900 pt-4 flex items-center justify-between">
        <span className="text-xs text-neutral-400 font-mono">LANG:</span>
        <div className="flex gap-2 text-xs font-mono">
          <button
            onClick={() => scrollToSection("winter")}
            className="hidden" // Invisible anchor helper
          />
          <LanguageSwitcherButton />
        </div>
      </div>
    </aside>
  );
};

const LanguageSwitcherButton: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <button
      onClick={() => setLanguage(language === "vi" ? "en" : "vi")}
      className="px-2 py-1 border border-neutral-200 dark:border-neutral-800 rounded hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-700 dark:text-neutral-300 font-medium transition-all"
    >
      {language === "vi" ? "Tiếng Việt" : "English"}
    </button>
  );
};
