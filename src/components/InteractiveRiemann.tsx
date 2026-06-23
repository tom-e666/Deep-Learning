"use client";

import React, { useState } from "react";
import { Mafs, Coordinates, Plot } from "mafs";
import "mafs/core.css";
import { InlineMath } from "react-katex";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveRiemann: React.FC = () => {
  const { t } = useLanguage();
  const [w, setW] = useState<number>(10); // Slope weight of Sigmoid
  const [n, setN] = useState<number>(4); // Number of neurons (intervals)

  // Target function to approximate: f(x) = sin(x) + 0.4 * cos(2.5 * x)
  const f = (x: number) => {
    return Math.sin(x) + 0.4 * Math.cos(2.5 * x);
  };

  // Sigmoid activation function
  const sigmoid = (val: number) => {
    return 1 / (1 + Math.exp(-val));
  };

  // Pulse function made of two sigmoids
  const pulse = (x: number, left: number, right: number, height: number, slope: number) => {
    const center = (left + right) / 2;
    const maxVal = sigmoid(slope * (center - left)) - sigmoid(slope * (center - right));
    const factor = maxVal > 0.01 ? 1 / maxVal : 1;
    return height * (sigmoid(slope * (x - left)) - sigmoid(slope * (x - right))) * factor;
  };

  // Total approximation function: sum of pulses
  const approx = (x: number, numIntervals: number, slope: number) => {
    const startX = -Math.PI;
    const endX = Math.PI;
    const step = (endX - startX) / numIntervals;
    let sum = 0;

    for (let i = 0; i < numIntervals; i++) {
      const left = startX + i * step;
      const right = left + step;
      const mid = (left + right) / 2;
      const height = f(mid);
      sum += pulse(x, left, right, height, slope);
    }
    return sum;
  };

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Mafs interactive plot area */}
        <div className="flex flex-col items-center border border-neutral-100 dark:border-neutral-800 rounded overflow-hidden bg-neutral-50 dark:bg-neutral-900/20">
          <Mafs
            height={220}
            width={380}
            viewBox={{ x: [-Math.PI - 0.2, Math.PI + 0.2], y: [-1.6, 1.6] }}
          >
            <Coordinates.Cartesian />
            
            {/* Target function (gray line) */}
            <Plot.OfX y={f} color="#a3a3a3" opacity={0.6} />

            {/* UAT approximation function (black/white depending on theme) */}
            <Plot.OfX
              y={(x) => approx(x, n, w)}
              color="currentColor"
              weight={2.5}
            />
          </Mafs>
        </div>

        {/* Sliders Area */}
        <div className="flex-1 w-full space-y-4 text-xs">
          <div>
            <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400 font-mono">
              <span>{t("w2_slider_w")} {w >= 90 ? "∞ (Pulse Step)" : w.toFixed(0)}</span>
            </div>
            <input
              type="range"
              min="2"
              max="100"
              step="1"
              value={w}
              onChange={(e) => setW(parseInt(e.target.value))}
              className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer dark:bg-neutral-800 accent-neutral-900 dark:accent-neutral-100"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400 font-mono">
              <span>{t("w2_slider_n")} {n}</span>
            </div>
            <input
              type="range"
              min="2"
              max="16"
              step="1"
              value={n}
              onChange={(e) => setN(parseInt(e.target.value))}
              className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer dark:bg-neutral-800 accent-neutral-900 dark:accent-neutral-100"
            />
          </div>

          <div className="p-3 bg-neutral-50 dark:bg-neutral-900/40 rounded border border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-500 leading-normal">
            <span className="text-neutral-850 dark:text-neutral-100 font-bold">——</span> {t("w2_legend_approx")} <InlineMath math="\hat{y}" /> {t("w2_legend_approx_tail")} <br />
            <span className="text-neutral-400 font-bold">——</span> {t("w2_legend_target")} <InlineMath math="f(x)" />. <br />
            {t("w2_legend_slope_desc")}
          </div>
        </div>
      </div>
    </div>
  );
};
