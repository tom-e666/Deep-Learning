"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveXOR: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [w1, setW1] = useState<number>(0.5);
  const [w2, setW2] = useState<number>(-0.5);
  const [bias, setBias] = useState<number>(0.0);

  // XOR Data points
  // 0,0 -> 0 (Class A, e.g. Blue)
  // 1,1 -> 0 (Class A, e.g. Blue)
  // 0,1 -> 1 (Class B, e.g. Green)
  // 1,0 -> 1 (Class B, e.g. Green)
  const points = [
    { x: 0, y: 0, label: 0 },
    { x: 1, y: 1, label: 0 },
    { x: 0, y: 1, label: 1 },
    { x: 1, y: 0, label: 1 },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;

    // Mapping function from [0, 1] to canvas coordinates
    const mapX = (val: number) => padding + val * (width - 2 * padding);
    const mapY = (val: number) => height - padding - val * (height - 2 * padding);

    // Draw grid/axes
    ctx.strokeStyle = "#e5e5e5";
    ctx.lineWidth = 1;
    ctx.beginPath();
    // X-axis
    ctx.moveTo(padding - 20, mapY(0));
    ctx.lineTo(width - padding + 20, mapY(0));
    // Y-axis
    ctx.moveTo(mapX(0), height - padding + 20);
    ctx.lineTo(mapX(0), padding - 20);
    ctx.stroke();

    // Draw decision boundary w1*x + w2*y + bias = 0  => y = (-w1*x - bias) / w2
    if (w2 !== 0) {
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.beginPath();

      const xStart = -0.5;
      const xEnd = 1.5;
      const yStart = (-w1 * xStart - bias) / w2;
      const yEnd = (-w1 * xEnd - bias) / w2;

      ctx.moveTo(mapX(xStart), mapY(yStart));
      ctx.lineTo(mapX(xEnd), mapY(yEnd));
      ctx.stroke();

      // Shade the positive region (w1*x + w2*y + bias > 0)
      ctx.fillStyle = "rgba(239, 68, 68, 0.05)";
      ctx.beginPath();
      ctx.moveTo(mapX(xStart), mapY(yStart));
      ctx.lineTo(mapX(xEnd), mapY(yEnd));
      if (w2 > 0) {
        ctx.lineTo(mapX(xEnd), mapY(1.5));
        ctx.lineTo(mapX(xStart), mapY(1.5));
      } else {
        ctx.lineTo(mapX(xEnd), mapY(-0.5));
        ctx.lineTo(mapX(xStart), mapY(-0.5));
      }
      ctx.closePath();
      ctx.fill();
    }

    // Draw data points
    points.forEach((pt) => {
      const cx = mapX(pt.x);
      const cy = mapY(pt.y);

      // Prediction: w1*x + w2*y + bias >= 0 ? 1 : 0
      const output = w1 * pt.x + w2 * pt.y + bias >= 0 ? 1 : 0;
      const isCorrect = output === pt.label;

      // Outer ring for correctness
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, 2 * Math.PI);
      ctx.strokeStyle = isCorrect ? "#22c55e" : "#ef4444";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Point circle
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, 2 * Math.PI);
      ctx.fillStyle = pt.label === 1 ? "#3b82f6" : "#10b981"; // Blue vs Green
      ctx.fill();

      // Label text
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 10px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`(${pt.x},${pt.y})`, cx, cy - 20);
    });
  }, [w1, w2, bias]);

  return (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
          {t("xor_simulation")}
        </h4>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
          {t("xor_desc")}
        </p>
      </div>

      <div className="flex flex-col items-center justify-center my-2">
        <canvas
          ref={canvasRef}
          width={280}
          height={200}
          className="border border-neutral-100 dark:border-neutral-800 rounded bg-neutral-50 dark:bg-neutral-900/50"
        />
        <span className="text-xs text-red-500 font-medium mt-2 bg-red-50 dark:bg-red-950/20 px-2 py-1 rounded">
          {t("xor_status_fail")}
        </span>
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400">
            <span>{t("weights")} w₁: {w1.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={w1}
            onChange={(e) => setW1(parseFloat(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer dark:bg-neutral-800 accent-neutral-900 dark:accent-neutral-100"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400">
            <span>{t("weights")} w₂: {w2.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={w2}
            onChange={(e) => setW2(parseFloat(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer dark:bg-neutral-800 accent-neutral-900 dark:accent-neutral-100"
          />
        </div>

        <div>
          <div className="flex justify-between mb-1 text-neutral-600 dark:text-neutral-400">
            <span>{t("bias")} b: {bias.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={bias}
            onChange={(e) => setBias(parseFloat(e.target.value))}
            className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer dark:bg-neutral-800 accent-neutral-900 dark:accent-neutral-100"
          />
        </div>
      </div>
    </div>
  );
};
