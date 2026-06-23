"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";

export const InteractiveSaddle: React.FC = () => {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [algo, setAlgo] = useState<"sgd" | "adam">("sgd");
  const [rotationAngle, setRotationAngle] = useState<number>(0.6); // slight rot

  // Physics simulation state using Refs to run at buttery 60fps
  const ballPosRef = useRef<{ x: number; y: number }>({ x: 0.15, y: -0.8 });
  const velocityRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const mRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 }); // First moment (Adam)
  const vRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 }); // Second moment (Adam)
  const isRollingRef = useRef<boolean>(false);
  const trajectoryRef = useRef<{ x: number; y: number }[]>([]);

  // Function of saddle point: z = x^2 - y^2
  const getZ = (x: number, y: number) => {
    return x * x - y * y;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const scale = 80;

    let animationId: number;

    const tick = () => {
      // 1. Physics update loop
      if (isRollingRef.current) {
        const x = ballPosRef.current.x;
        const y = ballPosRef.current.y;

        // Gradients of z = x^2 - y^2
        const gradX = 2 * x;
        const gradY = -2 * y; // notice direction is descending along y-axis

        if (algo === "sgd") {
          // Standard SGD: very slow near saddle (0,0)
          const lr = 0.04;
          velocityRef.current.x = -lr * gradX;
          velocityRef.current.y = -lr * gradY;
          
          ballPosRef.current.x += velocityRef.current.x;
          ballPosRef.current.y += velocityRef.current.y;
        } else {
          // Adam/Momentum simulation (momentum pushes it past the zero-gradient flat area)
          const lr = 0.05;
          const beta = 0.9;
          
          velocityRef.current.x = beta * velocityRef.current.x - lr * gradX;
          velocityRef.current.y = beta * velocityRef.current.y - lr * gradY;

          ballPosRef.current.x += velocityRef.current.x;
          ballPosRef.current.y += velocityRef.current.y;
        }

        // Record trajectory
        trajectoryRef.current.push({ ...ballPosRef.current });

        // Stop if ball leaves bounds
        if (Math.abs(ballPosRef.current.x) > 1.2 || Math.abs(ballPosRef.current.y) > 1.2) {
          isRollingRef.current = false;
        }
      }

      // 2. Render Loop
      ctx.clearRect(0, 0, width, height);

      // Coordinate Projection: 3D to 2D
      const project = (xVal: number, yVal: number, zVal: number) => {
        // Rotate around Z axis (yaw)
        const cosR = Math.cos(rotationAngle);
        const sinR = Math.sin(rotationAngle);
        const rotX = xVal * cosR - yVal * sinR;
        const rotY = xVal * sinR + yVal * cosR;

        // Rotate slightly around X axis (pitch)
        const cosX = Math.cos(0.55);
        const sinX = Math.sin(0.55);
        const projY = rotY * cosX - zVal * sinX;

        return {
          x: width / 2 + rotX * scale,
          y: height / 2 - 30 + projY * scale,
        };
      };

      // Draw Grid mesh for saddle point (Hyperbolic Paraboloid)
      ctx.strokeStyle = "rgba(100, 116, 139, 0.15)";
      ctx.lineWidth = 0.5;

      const steps = 15;
      const range = 1.0;

      // Lines of X constant
      for (let i = 0; i <= steps; i++) {
        const cx = -range + (i / steps) * 2 * range;
        ctx.beginPath();
        let started = false;
        for (let j = 0; j <= steps; j++) {
          const cy = -range + (j / steps) * 2 * range;
          const cz = getZ(cx, cy);
          const p = project(cx, cy, cz);
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // Lines of Y constant
      for (let j = 0; j <= steps; j++) {
        const cy = -range + (j / steps) * 2 * range;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= steps; i++) {
          const cx = -range + (i / steps) * 2 * range;
          const cz = getZ(cx, cy);
          const p = project(cx, cy, cz);
          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // Draw saddle point center marker (0,0,0)
      const centerP = project(0, 0, 0);
      ctx.beginPath();
      ctx.arc(centerP.x, centerP.y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = "#ef4444";
      ctx.fill();

      // Draw trajectory line
      if (trajectoryRef.current.length > 0) {
        ctx.strokeStyle = "#a3a3a3";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        trajectoryRef.current.forEach((pt, idx) => {
          const p = project(pt.x, pt.y, getZ(pt.x, pt.y));
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      }

      // Draw Ball
      const bx = ballPosRef.current.x;
      const by = ballPosRef.current.y;
      const bz = getZ(bx, by);
      const ballP = project(bx, by, bz);

      ctx.beginPath();
      ctx.arc(ballP.x, ballP.y, 7, 0, 2 * Math.PI);
      ctx.fillStyle = "#000000";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1;
      ctx.stroke();

      animationId = requestAnimationFrame(tick);
    };

    animationId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationId);
  }, [algo, rotationAngle]);

  const dropBall = () => {
    // Reset positions to saddle entry slope
    ballPosRef.current = { x: 0.8, y: -0.05 };
    velocityRef.current = { x: 0, y: 0 };
    trajectoryRef.current = [];
    isRollingRef.current = true;
  };

  const resetBall = () => {
    isRollingRef.current = false;
    ballPosRef.current = { x: 0.8, y: -0.05 };
    velocityRef.current = { x: 0, y: 0 };
    trajectoryRef.current = [];
  };

  return (
    <div className="flex flex-col h-full justify-between p-4">
      {/* Simulation options */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between text-xs mb-4">
        <div className="flex items-center gap-2">
          <span className="text-neutral-500 font-mono">{t("w43_algo")}</span>
          <div className="flex border border-neutral-200 dark:border-neutral-850 rounded overflow-hidden">
            <button
              onClick={() => {
                setAlgo("sgd");
                resetBall();
              }}
              className={`px-3 py-1 font-mono text-[10px] transition-all ${
                algo === "sgd"
                  ? "bg-black text-white dark:bg-white dark:text-black font-semibold"
                  : "bg-transparent text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"
              }`}
            >
              SGD
            </button>
            <button
              onClick={() => {
                setAlgo("adam");
                resetBall();
              }}
              className={`px-3 py-1 font-mono text-[10px] transition-all ${
                algo === "adam"
                  ? "bg-black text-white dark:bg-white dark:text-black font-semibold"
                  : "bg-transparent text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"
              }`}
            >
              Adam/Momentum
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={dropBall}
            className="px-3 py-1.5 bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-black rounded font-medium text-[11px]"
          >
            {t("w43_btn_drop")}
          </button>
          <button
            onClick={resetBall}
            className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 rounded hover:bg-neutral-50 dark:hover:bg-neutral-950 text-[11px]"
          >
            {t("w3_btn_reset")}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center my-2 relative">
        <canvas
          ref={canvasRef}
          width={340}
          height={200}
          className="border border-neutral-100 dark:border-neutral-800 rounded bg-neutral-50 dark:bg-neutral-900/50 cursor-ew-resize"
          onMouseDown={(e) => {
            const startX = e.clientX;
            const handleMouseMove = (moveEvent: MouseEvent) => {
              const dx = moveEvent.clientX - startX;
              setRotationAngle((prev) => prev + dx * 0.005);
            };
            const handleMouseUp = () => {
              window.removeEventListener("mousemove", handleMouseMove);
              window.removeEventListener("mouseup", handleMouseUp);
            };
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseup", handleMouseUp);
          }}
        />
        
        {/* Helper drag indicator */}
        <span className="absolute bottom-2 right-2 text-[9px] font-mono text-neutral-400 select-none">
          Drag to rotate 3D
        </span>
      </div>

      <div className="text-[10px] text-neutral-400 font-mono p-2 bg-neutral-50 dark:bg-neutral-950/20 rounded border border-neutral-100 dark:border-neutral-850">
        SGD: {t("w43_algo_sgd")} <br />
        Adam: {t("w43_algo_adam")}
      </div>
    </div>
  );
};
