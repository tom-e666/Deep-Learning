"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveRiemann: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [w, setW] = useState<number>(5); // Slope weight of Sigmoid
  const [n, setN] = useState<number>(4); // Number of neurons (intervals)

  // Target function to approximate: f(x) = sin(x) + 0.5 * cos(2.5 * x)
  const f = (x: number) => {
    return Math.sin(x) + 0.4 * Math.cos(2.5 * x);
  };

  // Sigmoid activation function
  const sigmoid = (val: number) => {
    return 1 / (1 + Math.exp(-val));
  };

  // Pulse function made of two sigmoids: height * [sigmoid(w * (x - left)) - sigmoid(w * (x - right))]
  const pulse = (x: number, left: number, right: number, height: number, slope: number) => {
    // Normalization factor: peak height of sigmoid(w*(x-left)) - sigmoid(w*(x-right)) at center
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Mappings
    const mapX = (xVal: number) => {
      // Input domain: [-PI, PI]
      return ((xVal + Math.PI) / (2 * Math.PI)) * (width - 40) + 20;
    };

    const mapY = (yVal: number) => {
      // Range: [-1.5, 1.5]
      return height / 2 - (yVal / 1.5) * (height / 2 - 20);
    };

    // Draw baseline
    ctx.strokeStyle = "#e5e5e5";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, height / 2);
    ctx.lineTo(width - 20, height / 2);
    ctx.stroke();

    // Draw target function f(x)
    ctx.strokeStyle = "#a3a3a3";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    let started = false;
    for (let cx = -Math.PI; cx <= Math.PI; cx += 0.05) {
      const cy = f(cx);
      if (!started) {
        ctx.moveTo(mapX(cx), mapY(cy));
        started = true;
      } else {
        ctx.lineTo(mapX(cx), mapY(cy));
      }
    }
    ctx.stroke();
    ctx.setLineDash([]); // Reset

    // Draw approximation function approx(x)
    ctx.strokeStyle = "#ef4444"; // Red for UAT approximation
    ctx.lineWidth = 2;
    ctx.beginPath();
    started = false;
    for (let cx = -Math.PI; cx <= Math.PI; cx += 0.02) {
      const cy = approx(cx, n, w);
      if (!started) {
        ctx.moveTo(mapX(cx), mapY(cy));
        started = true;
      } else {
        ctx.lineTo(mapX(cx), mapY(cy));
      }
    }
    ctx.stroke();

    // Optional: Draw the individual pulses as faint structures to show "bricks"
    ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
    ctx.lineWidth = 1;
    const startX = -Math.PI;
    const endX = Math.PI;
    const step = (endX - startX) / n;
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      const left = startX + i * step;
      const right = left + step;
      const heightVal = f((left + right) / 2);

      let pStarted = false;
      for (let cx = -Math.PI; cx <= Math.PI; cx += 0.05) {
        const cy = pulse(cx, left, right, heightVal, w);
        if (!pStarted) {
          ctx.moveTo(mapX(cx), mapY(cy));
          pStarted = true;
        } else {
          ctx.lineTo(mapX(cx), mapY(cy));
        }
      }
      ctx.stroke();
    }
  }, [w, n]);

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Canvas area */}
        <div className="flex flex-col items-center">
          <canvas
            ref={canvasRef}
            width={380}
            height={200}
            className="border border-neutral-100 dark:border-neutral-800 rounded bg-neutral-50 dark:bg-neutral-900/50"
          />
          <div className="flex justify-between w-full px-2 text-[10px] text-neutral-400 font-mono mt-1">
            <span>x = -π</span>
            <span>0</span>
            <span>x = π</span>
          </div>
        </div>

        {/* Sliders Area */}
        <div className="flex-1 w-full space-y-4 text-xs">
          <div>
            <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400 font-mono">
              <span>{t("w2_slider_w")} {w >= 45 ? "∞ (Pulse Step)" : w.toFixed(0)}</span>
            </div>
            <input
              type="range"
              min="2"
              max="50"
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
            <span className="text-red-500 font-bold">●</span>{" Red curve: $\\hat{y}$ (neural network approximation)."} <br />
            <span className="text-neutral-400 font-bold">--</span>{" Dashed: target function $f(x)$."} <br />
            <span className="text-blue-400 font-bold">●</span>{" Light blue: Individual sigmoid pulse bricks."}
          </div>
        </div>
      </div>
    </div>
  );
};
