"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveResNet: React.FC = () => {
  const { t } = useLanguage();
  const [depth, setDepth] = useState<number>(30);
  const [skipEnabled, setSkipEnabled] = useState<boolean>(true);

  // Gradient computation: with skip, error remains strong. 
  // Without skip, we multiply by weights (e.g., 0.94) at each layer.
  const getGradientAt = (index: number) => {
    if (skipEnabled) {
      return 1.0;
    } else {
      return Math.pow(0.94, depth - index);
    }
  };

  // Convert gradient strength to Vercel/Geist compliant colors:
  // Strong: Vibrant Vercel Red (#ef4444) or monochrome black.
  // We'll use Red for healthy gradient, and faded slate/green for dead gradient.
  const getColorForGradient = (grad: number) => {
    if (grad < 0.05) return "#9ca3af"; // Gray (dead)
    if (grad < 0.3) return "#60a5fa";  // Blue (very weak)
    if (grad < 0.7) return "#fb923c";  // Orange (moderate)
    return "#ef4444";                  // Red (healthy / alive)
  };

  // Generate steps to show (sampling down to fits canvas)
  const stepsToShow = 12;

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-4">
        <div>
          <label className="flex items-center gap-2 font-medium text-neutral-800 dark:text-neutral-200">
            <input
              type="checkbox"
              checked={skipEnabled}
              onChange={(e) => setSkipEnabled(e.target.checked)}
              className="w-4 h-4 rounded text-black border-neutral-300 dark:border-neutral-700 accent-black dark:accent-white focus:ring-0"
            />
            <span>{t("w41_toggle_skip")}</span>
          </label>
        </div>

        <div>
          <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400 font-mono">
            <span>{t("w41_slider_depth")} {depth}</span>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={depth}
            onChange={(e) => setDepth(parseInt(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer dark:bg-neutral-800 accent-neutral-900 dark:accent-neutral-100"
          />
        </div>
      </div>

      {/* Visualizer Flow representation */}
      <div className="flex flex-col items-center justify-center p-4 bg-neutral-50 dark:bg-neutral-900/30 rounded border border-neutral-100 dark:border-neutral-800">
        <div className="flex items-center justify-between w-full max-w-md gap-1">
          {/* Backpropagation Direction Label */}
          <span className="text-[10px] font-mono text-neutral-400">Backprop ➔</span>
          
          {Array.from({ length: stepsToShow }).map((_, i) => {
            const index = Math.round((i / (stepsToShow - 1)) * depth);
            const gradient = getGradientAt(index);
            const color = getColorForGradient(gradient);
            
            return (
              <div key={i} className="flex flex-col items-center relative flex-1">
                {/* Connection line */}
                {i > 0 && (
                  <div 
                    className="absolute right-[50%] top-3.5 w-full h-[2px] -z-10 transition-all duration-300"
                    style={{ backgroundColor: color }}
                  />
                )}
                {/* Skip connection arc visual representation */}
                {skipEnabled && i > 0 && i % 2 === 0 && (
                  <svg className="absolute -top-4 left-[-100%] w-[200%] h-4 overflow-visible -z-10 pointer-events-none text-red-400/50">
                    <path d="M 5,16 A 15,15 0 0,1 45,16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2,2" />
                  </svg>
                )}
                
                {/* Node Box */}
                <div
                  className="w-7 h-7 rounded border flex items-center justify-center transition-all duration-300 font-mono text-[9px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: color, borderColor: color }}
                >
                  L{index}
                </div>
                
                {/* Gradient value label */}
                <span className="text-[9px] font-mono text-neutral-400 mt-1">
                  {gradient.toFixed(2)}
                </span>
              </div>
            );
          })}
          
          <span className="text-[10px] font-mono text-neutral-400">➔ Loss</span>
        </div>

        {/* Status Box */}
        <div className="mt-6 text-xs text-center font-medium">
          {skipEnabled ? (
            <span className="text-green-500 bg-green-50 dark:bg-green-950/20 px-3 py-1 rounded">
              {t("w41_status_alive")}
            </span>
          ) : (
            <span className="text-red-500 bg-red-50 dark:bg-red-950/20 px-3 py-1 rounded">
              {t("w41_status_dead")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
