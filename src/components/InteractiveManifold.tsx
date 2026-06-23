"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveManifold: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dim, setDim] = useState<number>(2); // 2 or 3
  const [angleY, setAngleY] = useState<number>(0.5); // Rotation angle

  // Generate spiral points
  const generateSpirals = () => {
    const points: { x: number; y: number; z: number; label: number }[] = [];
    const numPoints = 80;

    // Spiral 1
    for (let i = 0; i < numPoints; i++) {
      const theta = (i / numPoints) * 3 * Math.PI;
      const r = (i / numPoints) * 0.8 + 0.1;
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      // Lift in 3D: z depends on distance or class
      const z = dim === 3 ? r * 0.6 : 0;
      points.push({ x, y, z, label: 0 });
    }

    // Spiral 2 (shifted by PI)
    for (let i = 0; i < numPoints; i++) {
      const theta = (i / numPoints) * 3 * Math.PI + Math.PI;
      const r = (i / numPoints) * 0.8 + 0.1;
      const x = r * Math.cos(theta);
      const y = r * Math.sin(theta);
      const z = dim === 3 ? -r * 0.6 : 0;
      points.push({ x, y, z, label: 1 });
    }

    return points;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const scale = 110;

      // Project 3D to 2D
      const project = (x: number, y: number, z: number) => {
        // Rotate around Y axis
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const rotX = x * cosY - z * sinY;
        const rotZ = x * sinY + z * cosY;

        // Rotate slightly around X axis for perspective
        const cosX = Math.cos(0.4);
        const sinX = Math.sin(0.4);
        const rotY = y * cosX - rotZ * sinX;

        // Căn giữa canvas
        const px = width / 2 + rotX * scale;
        const py = height / 2 + rotY * scale;
        return { x: px, y: py, z: rotZ };
      };

      const points = generateSpirals();

      // Sort points by z-index for correct rendering order (Painter's algorithm)
      const projectedPoints = points.map((p) => ({
        ...project(p.x, p.y, p.z),
        label: p.label,
      }));
      projectedPoints.sort((a, b) => b.z - a.z);

      // Draw decision plane if in 3D
      if (dim === 3) {
        ctx.fillStyle = "rgba(100, 116, 139, 0.08)";
        ctx.strokeStyle = "rgba(100, 116, 139, 0.2)";
        ctx.lineWidth = 1;

        // Draw a flat separator plane at z=0 (rotated)
        const corners = [
          project(-1, -0.8, 0),
          project(1, -0.8, 0),
          project(1, 0.8, 0),
          project(-1, 0.8, 0),
        ];

        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        for (let i = 1; i < 4; i++) {
          ctx.lineTo(corners[i].x, corners[i].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Draw points
      projectedPoints.forEach((p) => {
        ctx.beginPath();
        // Point size slightly larger if closer (perspective)
        const radius = Math.max(2, 4 + p.z * 1.5);
        ctx.arc(p.x, p.y, radius, 0, 2 * Math.PI);
        ctx.fillStyle = p.label === 0 ? "#10b981" : "#3b82f6"; // Green vs Blue
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.6)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Auto rotation in 3D mode
      if (dim === 3) {
        setAngleY((prev) => (prev + 0.005) % (2 * Math.PI));
      }
    };

    // If in 3D, run continuous animation loop. Otherwise, render once.
    if (dim === 3) {
      const loop = () => {
        render();
        animationId = requestAnimationFrame(loop);
      };
      loop();
    } else {
      render();
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [dim, angleY]);

  return (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
          {t("manifold_simulation")}
        </h4>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
          {t("manifold_desc")}
        </p>
      </div>

      <div className="flex flex-col items-center justify-center my-2">
        <canvas
          ref={canvasRef}
          width={280}
          height={200}
          className="border border-neutral-100 dark:border-neutral-800 rounded bg-neutral-50 dark:bg-neutral-900/50 cursor-pointer"
          onClick={() => {
            if (dim === 2) {
              setDim(3);
            } else {
              setDim(2);
              setAngleY(0.5); // Reset angle
            }
          }}
        />
        <span
          className={`text-xs font-medium mt-2 px-2 py-1 rounded transition-colors ${
            dim === 3
              ? "bg-green-50 text-green-600 dark:bg-green-950/20"
              : "bg-neutral-100 text-neutral-600 dark:bg-neutral-800"
          }`}
        >
          {dim === 3 ? t("manifold_status_untangled") : t("manifold_status_tangled")}
        </span>
      </div>

      <div className="text-xs space-y-2">
        <span className="text-neutral-500 dark:text-neutral-400 block">
          {t("hidden_dim")} <strong className="text-neutral-800 dark:text-neutral-200">{dim}D</strong>
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setDim(2);
              setAngleY(0.5);
            }}
            className={`flex-1 py-1.5 rounded border text-center transition-all ${
              dim === 2
                ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white font-semibold"
                : "bg-transparent text-neutral-600 border-neutral-200 dark:text-neutral-400 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
            }`}
          >
            2D (No Layer)
          </button>
          <button
            onClick={() => setDim(3)}
            className={`flex-1 py-1.5 rounded border text-center transition-all ${
              dim === 3
                ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white font-semibold"
                : "bg-transparent text-neutral-600 border-neutral-200 dark:text-neutral-400 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
            }`}
          >
            3D (With Layer)
          </button>
        </div>
      </div>
    </div>
  );
};
