"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0); // 0 to 1 (animation state)
  const [rotationAngle, setRotationAngle] = useState<number>(0);

  // Generate Swiss Roll points
  const pointsRef = useRef<Point3D[]>([]);

  useEffect(() => {
    // Generate once
    const pts: Point3D[] = [];
    const numPoints = 120;

    // Spiral A (Green)
    for (let i = 0; i < numPoints; i++) {
      const theta = 0.5 * Math.PI + (i / numPoints) * 2 * Math.PI;
      const r = (theta / (2.5 * Math.PI)) * 0.7 + 0.1;
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      const z = (i % 5 - 2) * 0.1; // small depth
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

  // Animation loop
  useEffect(() => {
    let animationId: number;

    const tick = () => {
      // Rotation angle updates continuously
      setRotationAngle((prev) => (prev + 0.005) % (2 * Math.PI));

      if (isRunning) {
        setProgress((prev) => {
          if (prev >= 1) {
            setIsRunning(false);
            return 1;
          }
          return Math.min(1, prev + 0.008); // 8/1000 per frame
        });
      }
      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationId);
  }, [isRunning]);

  // Render canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const scale = 110;

    ctx.clearRect(0, 0, width, height);

    // Coordinate mapping projection
    const project = (x: number, y: number, z: number) => {
      // Rotate around Y axis
      const cosY = Math.cos(rotationAngle);
      const sinY = Math.sin(rotationAngle);
      const rotX = x * cosY - z * sinY;
      const rotZ = x * sinY + z * cosY;

      // Pitch (tilt)
      const cosX = Math.cos(0.4);
      const sinX = Math.sin(0.4);
      const rotY = y * cosX - rotZ * sinX;

      return {
        x: width / 2 + rotX * scale,
        y: height / 2 + rotY * scale,
        z: rotZ,
      };
    };

    // Calculate intermediate positions for points based on current progress (t)
    // At t=0: standard spiral (x, y, z)
    // At t=1: disentangled flat line:
    //   X target = theta/3 - 1 (normalized angle)
    //   Y target = label === 0 ? -0.3 : 0.3
    //   Z target = z (unchanged depth)
    const tVal = progress;
    const currentPoints = pointsRef.current.map((pt) => {
      const targetX = (pt.theta / (3 * Math.PI)) * 2 - 1;
      const targetY = pt.label === 0 ? -0.35 : 0.35;
      const targetZ = pt.z * 0.5;

      const x = (1 - tVal) * pt.x + tVal * targetX;
      const y = (1 - tVal) * pt.y + tVal * targetY;
      const z = (1 - tVal) * pt.z + tVal * targetZ;

      const proj = project(x, y, z);
      return {
        ...proj,
        label: pt.label,
      };
    });

    // Draw separation decision boundary boundary if disentangled (tVal > 0.6)
    if (tVal > 0.6) {
      const alpha = (tVal - 0.6) / 0.4;
      ctx.strokeStyle = `rgba(239, 68, 68, ${alpha * 0.35})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      // Draw a line at Y = 0 (projected)
      const p1 = project(-1.2, 0, 0);
      const p2 = project(1.2, 0, 0);
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Sort by depth (Painter's algorithm)
    currentPoints.sort((a, b) => b.z - a.z);

    // Draw points
    currentPoints.forEach((pt) => {
      ctx.beginPath();
      const r = Math.max(1.5, 4.5 + pt.z * 2);
      ctx.arc(pt.x, pt.y, r, 0, 2 * Math.PI);
      ctx.fillStyle = pt.label === 0 ? "#10b981" : "#3b82f6"; // Green vs Blue
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.7)";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    });
  }, [progress, rotationAngle]);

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
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-white/80 dark:bg-black/80 border border-neutral-200 dark:border-neutral-800">
            {progress < 0.95 ? t("w3_status_tangled") : t("w3_status_untangled")}
          </div>
        </div>

        {/* Info & Animation Triggers */}
        <div className="flex-1 w-full space-y-4">
          <div className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
            {t("w3_interactive_desc")}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsRunning(true)}
              disabled={isRunning || progress >= 1}
              className="flex-1 text-xs py-2 bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-black rounded font-medium disabled:opacity-50 transition-colors"
            >
              {t("w3_btn_run")}
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                setProgress(0);
              }}
              className="text-xs px-3 py-2 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 rounded hover:bg-neutral-50 dark:hover:bg-neutral-950 transition-colors"
            >
              {t("w3_btn_reset")}
            </button>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono text-neutral-400">
              <span>Layer 0 (Input)</span>
              <span>Layer 4 (Output)</span>
            </div>
            <div className="w-full h-1 bg-neutral-100 dark:bg-neutral-800 rounded overflow-hidden">
              <div
                className="h-full bg-neutral-900 dark:bg-neutral-100 transition-all duration-75"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
