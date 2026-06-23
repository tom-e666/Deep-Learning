"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveAttention: React.FC = () => {
  const { t, language } = useLanguage();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Sentences words array
  const wordsVI = ["Con báo", "săn", "mồi", "vì", "nó", "đói"];
  const wordsEN = ["The leopard", "hunts", "prey", "because", "it", "is hungry"];
  const words = language === "vi" ? wordsVI : wordsEN;

  // Custom attention matrices coefficients
  // row: index of the word we look from (hovered)
  // col: target attention weight
  const getAttentionWeight = (fromIdx: number, toIdx: number) => {
    // If it's "nó" / "it" (index 4)
    if (fromIdx === 4) {
      if (toIdx === 0) return 0.65; // "nó" -> "Con báo"
      if (toIdx === 5) return 0.25; // "nó" -> "đói"
      if (toIdx === 4) return 0.05;
      return 0.01;
    }
    // If it's "đói" / "is hungry" (index 5)
    if (fromIdx === 5) {
      if (toIdx === 0) return 0.45; // "đói" -> "Con báo"
      if (toIdx === 4) return 0.35; // "đói" -> "nó"
      return 0.05;
    }
    // Default weights
    if (fromIdx === toIdx) return 0.4;
    if (Math.abs(fromIdx - toIdx) === 1) return 0.3;
    return 0.05;
  };

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="mb-4">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {t("w42_interactive_desc")}
        </p>
      </div>

      <div className="relative p-8 bg-neutral-50 dark:bg-neutral-900/30 rounded border border-neutral-100 dark:border-neutral-800 flex flex-col items-center min-h-[160px] justify-center overflow-visible">
        {/* SVG Drawing for Attention connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
          {hoveredIdx !== null &&
            words.map((_, toIdx) => {
              const weight = getAttentionWeight(hoveredIdx, toIdx);
              if (weight < 0.02) return null;

              // Calculate positions of words centers
              const fromX = 40 + hoveredIdx * (260 / (words.length - 1));
              const toX = 40 + toIdx * (260 / (words.length - 1));

              // Compute an arc path y-offset
              const distance = Math.abs(fromX - toX);
              const height = distance * 0.45;
              const midX = (fromX + toX) / 2;
              const pathD = `M ${fromX},75 Q ${midX},${75 - height} ${toX},75`;

              const isStrong = weight > 0.2;

              return (
                <path
                  key={toIdx}
                  d={pathD}
                  fill="none"
                  stroke={isStrong ? "#ef4444" : "rgba(100, 116, 139, 0.2)"}
                  strokeWidth={isStrong ? 2.5 : 0.8}
                  strokeDasharray={isStrong ? "none" : "2,2"}
                  className="transition-all duration-300"
                />
              );
            })}
        </svg>

        {/* Words inline display */}
        <div className="flex justify-between w-full max-w-[340px] mt-16 relative z-10">
          {words.map((word, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <span
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`cursor-pointer px-2 py-1 text-xs font-mono rounded border transition-all select-none ${
                  isHovered
                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white font-bold scale-110 shadow-sm"
                    : "bg-white text-neutral-600 border-neutral-200 dark:bg-neutral-900 dark:text-neutral-400 dark:border-neutral-800 hover:border-neutral-400"
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Hover detail legend overlay */}
        {hoveredIdx !== null && (
          <div className="absolute bottom-2 left-4 text-[9px] font-mono text-neutral-400 transition-all">
            Active: "{words[hoveredIdx]}" ➔ Attention details
          </div>
        )}
      </div>
    </div>
  );
};
