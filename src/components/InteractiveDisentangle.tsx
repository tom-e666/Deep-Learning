"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Point3D {
  x: number;
  y: number;
  z: number;
  theta: number;
  label: number;
}

export const InteractiveDisentangle: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // DOM refs to bypass React state updates for buttery 60fps rendering
  const statusRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const runBtnRef = useRef<HTMLButtonElement>(null);

  // States that do not trigger re-render on every animation frame
  const isRunningRef = useRef<boolean>(false);
  const progressRef = useRef<number>(0);
  const rotationAngleRef = useRef<number>(0);
  const pointsRef = useRef<Point3D[]>([]);

  // Trigger state only for enabling/disabling button state changes if needed, 
  // or we can manipulate them directly via DOM refs. We use a small state for basic button disabled toggle.
  const [btnState, setBtnState] = useState({ isRunning: false, isCompleted: false });

  useEffect(() => {
    // Generate Swiss Roll points
    const pts: Point3D[] = [];
    const numPoints = 100; // Sampled down slightly for maximum performance

    // Spiral A (Green)
    for (let i = 0; i < numPoints; i++) {
      const theta = 0.5 * Math.PI + (i / numPoints) * 2 * Math.PI;
      const r = (theta / (2.5 * Math.PI)) * 0.7 + 0.1;
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      const z = (i % 5 - 2) * 0.1; 
      pts.push({ x, y, z, theta, label: 0 });
    }

    // Spiral B (Blue)
    for (let i = 0; i < numPoints; i++) {
      const theta = 0.5 * Math.PI + (i / numPoints) * 2 * Math.PI + Math.PI;
      const r = ((theta - Math.PI) / (2.5 * Math.PI)) * 0.7 + 0.1;
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      const z = (i % 5 - 2) * 0.1;
      pts.push({ x, y, z, theta, label: 1 });
    }

    pointsRef.current = pts;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const scale = 110;

    let animationId: number;

    const tick = () => {
      // 1. Update rotation angle
      rotationAngleRef.current = (rotationAngleRef.current + 0.005) % (2 * Math.PI);

      // 2. Update progress if running
      if (isRunningRef.current) {
        progressRef.current = Math.min(1, progressRef.current + 0.008);
        if (progressRef.current >= 1) {
          isRunningRef.current = false;
          setBtnState({ isRunning: false, isCompleted: true });
        }
      }

      const progress = progressRef.current;
      const rotationAngle = rotationAngleRef.current;

      // 3. Render Canvas
      ctx.clearRect(0, 0, width, height);

      // Project 3D to 2D
      const project = (x: number, y: number, z: number) => {
        const cosY = Math.cos(rotationAngle);
        const sinY = Math.sin(rotationAngle);
        const rotX = x * cosY - z * sinY;
        const rotZ = x * sinY + z * cosY;

        const cosX = Math.cos(0.4);
        const sinX = Math.sin(0.4);
        const rotY = y * cosX - rotZ * sinX;

        return {
          x: width / 2 + rotX * scale,
          y: height / 2 + rotY * scale,
          z: rotZ,
        };
      };

      // Calculate current points coordinates
      const currentPoints = pointsRef.current.map((pt) => {
        const targetX = (pt.theta / (3 * Math.PI)) * 2 - 1;
        const targetY = pt.label === 0 ? -0.35 : 0.35;
        const targetZ = pt.z * 0.5;

        const x = (1 - progress) * pt.x + progress * targetX;
        const y = (1 - progress) * pt.y + progress * targetY;
        const z = (1 - progress) * pt.z + progress * targetZ;

        return {
          ...project(x, y, z),
          label: pt.label,
        };
      });

      // Draw separation boundary
      if (progress > 0.6) {
        const alpha = (progress - 0.6) / 0.4;
        ctx.strokeStyle = `rgba(239, 68, 68, ${alpha * 0.35})`;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        const p1 = project(-1.2, 0, 0);
        const p2 = project(1.2, 0, 0);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw points (Painter's algorithm)
      currentPoints.sort((a, b) => b.z - a.z);
      currentPoints.forEach((pt) => {
        ctx.beginPath();
        const r = Math.max(1.5, 4.5 + pt.z * 2);
        ctx.arc(pt.x, pt.y, r, 0, 2 * Math.PI);
        ctx.fillStyle = pt.label === 0 ? "#10b981" : "#3b82f6";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 0.6;
        ctx.stroke();
      });

      // 4. Update DOM items directly (extremely fast, zero React re-render lag)
      if (statusRef.current) {
        statusRef.current.innerText = progress < 0.95 ? t("w3_status_tangled") : t("w3_status_untangled");
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress * 100}%`;
      }

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationId);
  }, [t]);

  const handleRun = () => {
    isRunningRef.current = true;
    setBtnState({ isRunning: true, isCompleted: false });
  };

  const handleReset = () => {
    isRunningRef.current = false;
    progressRef.current = 0;
    setBtnState({ isRunning: false, isCompleted: false });
  };

  return (
    <div className="flex flex-col h-full justify-between">
      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Render Canvas */}
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={340}
            height={200}
            className="border border-neutral-100 dark:border-neutral-800 rounded bg-neutral-50 dark:bg-neutral-900/50"
          />
          <div
            ref={statusRef}
            className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-white/80 dark:bg-black/80 border border-neutral-200 dark:border-neutral-800"
          >
            {t("w3_status_tangled")}
          </div>
        </div>

        {/* Info & Animation Triggers */}
        <div className="flex-1 w-full space-y-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
            {t("w3_interactive_desc")}
          </div>

          <div className="flex gap-2">
            <button
              ref={runBtnRef}
              onClick={handleRun}
              disabled={btnState.isRunning || btnState.isCompleted}
              className="flex-1 text-xs py-2 bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-black rounded font-medium disabled:opacity-50 transition-colors"
            >
              {t("w3_btn_run")}
            </button>
            <button
              onClick={handleReset}
              className="text-xs px-3 py-2 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 rounded hover:bg-neutral-50 dark:hover:bg-neutral-950 transition-colors"
            >
              {t("w3_btn_reset")}
            </button>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono text-neutral-400">
              <span>{t("w3_layer_input")}</span>
              <span>{t("w3_layer_output")}</span>
            </div>
            <div className="w-full h-1 bg-neutral-100 dark:bg-neutral-800 rounded overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-neutral-900 dark:bg-neutral-100 transition-all duration-75"
                style={{ width: "0%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
