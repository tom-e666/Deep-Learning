"use client";

import React from "react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

interface PanelProps {
  children: React.ReactNode;
  className?: string;
}

export const PanelContainer: React.FC<PanelProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 p-6 flex flex-col justify-between transition-all hover:border-neutral-300 dark:hover:border-neutral-700 min-h-[160px] ${className}`}
    >
      {children}
    </div>
  );
};

export const TextPanel: React.FC<{ title?: string; text: string; highlight?: string }> = ({
  title,
  text,
  highlight,
}) => {
  return (
    <PanelContainer className="col-span-1 md:col-span-2">
      <div>
        {title && (
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2">
            {title}
          </h4>
        )}
        <p className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed font-sans">
          {text}
        </p>
      </div>
      {highlight && (
        <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs font-medium text-neutral-500 dark:text-neutral-400 italic">
          {highlight}
        </div>
      )}
    </PanelContainer>
  );
};

export const MathPanel: React.FC<{ formula: string; description?: string }> = ({
  formula,
  description,
}) => {
  return (
    <PanelContainer className="justify-center items-center text-center">
      <div className="w-full overflow-x-auto py-2">
        <BlockMath math={formula} />
      </div>
      {description && (
        <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-2 font-mono">
          {description}
        </p>
      )}
    </PanelContainer>
  );
};

export const ImagePanel: React.FC<{ src: string; alt: string; caption?: string }> = ({
  src,
  alt,
  caption,
}) => {
  return (
    <PanelContainer className="items-center justify-center">
      <div className="relative w-full aspect-video flex items-center justify-center overflow-hidden rounded bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800">
        {/* Render a custom SVG schematic representation in place of placeholder image */}
        {src === "perceptron" ? (
          <svg viewBox="0 0 200 120" className="w-full max-w-[160px] h-auto text-neutral-900 dark:text-neutral-100 fill-none stroke-current" strokeWidth="1.5">
            {/* Inputs */}
            <circle cx="30" cy="30" r="10" />
            <circle cx="30" cy="90" r="10" />
            <text x="26" y="34" className="text-[10px] font-sans stroke-none fill-current font-bold">x₁</text>
            <text x="26" y="94" className="text-[10px] font-sans stroke-none fill-current font-bold">x₂</text>
            
            {/* Neuron */}
            <circle cx="120" cy="60" r="16" />
            <text x="114" y="64" className="text-[10px] font-sans stroke-none fill-current font-bold">∑</text>
            
            {/* Connections */}
            <line x1="40" y1="30" x2="105" y2="52" />
            <line x1="40" y1="90" x2="105" y2="68" />
            <text x="65" y="34" className="text-[8px] font-mono stroke-none fill-current">w₁</text>
            <text x="65" y="86" className="text-[8px] font-mono stroke-none fill-current">w₂</text>
            
            {/* Output */}
            <line x1="136" y1="60" x2="170" y2="60" />
            <circle cx="180" cy="60" r="10" />
            <text x="177" y="63" className="text-[8px] font-sans stroke-none fill-current font-bold">y</text>
          </svg>
        ) : src === "paper" ? (
          <svg viewBox="0 0 100 120" className="w-[80px] h-auto text-neutral-400 dark:text-neutral-600 fill-none stroke-current" strokeWidth="1.2">
            <rect x="10" y="10" width="80" height="100" rx="4" />
            <line x1="20" y1="25" x2="80" y2="25" strokeWidth="2.5" className="stroke-neutral-800 dark:stroke-neutral-200" />
            <line x1="20" y1="40" x2="50" y2="40" strokeWidth="2" />
            <line x1="20" y1="55" x2="80" y2="55" />
            <line x1="20" y1="65" x2="80" y2="65" />
            <line x1="20" y1="75" x2="80" y2="75" />
            <line x1="20" y1="85" x2="60" y2="85" />
          </svg>
        ) : src === "relu" ? (
          <svg viewBox="0 0 100 100" className="w-[100px] h-auto text-neutral-900 dark:text-neutral-100 fill-none stroke-current" strokeWidth="1.5">
            {/* Axes */}
            <line x1="10" y1="80" x2="90" y2="80" strokeWidth="0.8" className="stroke-neutral-300 dark:stroke-neutral-700" />
            <line x1="50" y1="10" x2="50" y2="90" strokeWidth="0.8" className="stroke-neutral-300 dark:stroke-neutral-700" />
            {/* ReLU graph */}
            <path d="M 15 80 L 50 80 L 85 20" strokeWidth="2.5" className="stroke-neutral-950 dark:stroke-neutral-50" />
            <text x="65" y="30" className="text-[8px] font-mono stroke-none fill-current">f(x) = max(0, x)</text>
          </svg>
        ) : src === "alexnet" ? (
          <svg viewBox="0 0 240 100" className="w-full max-w-[200px] h-auto text-neutral-400 dark:text-neutral-600 fill-none stroke-current" strokeWidth="1.2">
            {/* Input image block */}
            <rect x="10" y="20" width="30" height="60" rx="2" className="stroke-neutral-900 dark:stroke-neutral-100" />
            <text x="14" y="54" className="text-[7px] stroke-none fill-current font-bold">Input</text>

            {/* Conv blocks (hierarchical size reduction) */}
            <rect x="55" y="25" width="22" height="50" rx="1.5" />
            <rect x="90" y="30" width="18" height="40" rx="1.5" />
            <rect x="120" y="35" width="14" height="30" rx="1.5" />

            {/* FC Layers as vertical dot arrays */}
            <g className="stroke-neutral-700 dark:stroke-neutral-300">
              <circle cx="160" cy="25" r="2" fill="currentColor" />
              <circle cx="160" cy="40" r="2" fill="currentColor" />
              <circle cx="160" cy="55" r="2" fill="currentColor" />
              <circle cx="160" cy="70" r="2" fill="currentColor" />

              <circle cx="195" cy="30" r="2" fill="currentColor" />
              <circle cx="195" cy="50" r="2" fill="currentColor" />
              <circle cx="195" cy="70" r="2" fill="currentColor" />

              {/* Connections (simplified) */}
              <line x1="162" y1="25" x2="193" y2="30" strokeWidth="0.5" />
              <line x1="162" y1="40" x2="193" y2="30" strokeWidth="0.5" />
              <line x1="162" y1="55" x2="193" y2="50" strokeWidth="0.5" />
              <line x1="162" y1="70" x2="193" y2="70" strokeWidth="0.5" />
            </g>

            {/* Output layer */}
            <circle cx="225" cy="50" r="4" className="stroke-neutral-900 dark:stroke-neutral-100" />
            <line x1="197" y1="50" x2="221" y2="50" strokeWidth="0.8" />

            {/* Arrows/indicators */}
            <path d="M 43 50 L 51 50 M 48 47 L 51 50 L 48 53" />
            <path d="M 80 50 L 86 50 M 83 47 L 86 50 L 83 53" />
            <path d="M 111 50 L 116 50 M 113 47 L 116 50 L 113 53" />
          </svg>
        ) : src === "sae" ? (
          <svg viewBox="0 0 220 110" className="w-full max-w-[180px] h-auto text-neutral-400 dark:text-neutral-600 fill-none stroke-current" strokeWidth="1.2">
            {/* Input x */}
            <circle cx="20" cy="35" r="4" fill="currentColor" />
            <circle cx="20" cy="55" r="4" fill="currentColor" />
            <circle cx="20" cy="75" r="4" fill="currentColor" />
            <text x="17" y="18" className="text-[8px] stroke-none fill-current font-mono">x</text>

            {/* Hidden Sparse Layer (Expanded size M >> d_model) */}
            {/* We draw many nodes but highlight only one active (green or white) to show sparsity */}
            <circle cx="110" cy="15" r="3" />
            <circle cx="110" cy="30" r="3" />
            <circle cx="110" cy="45" r="3" fill="#10b981" className="stroke-green-500" /> {/* Active sparse neuron */}
            <circle cx="110" cy="60" r="3" />
            <circle cx="110" cy="75" r="3" />
            <circle cx="110" cy="90" r="3" />
            <text x="102" y="105" className="text-[7px] stroke-none fill-current font-mono">f(x) (Sparse)</text>

            {/* Output reconstructed x_hat */}
            <circle cx="200" cy="35" r="4" />
            <circle cx="200" cy="55" r="4" />
            <circle cx="200" cy="75" r="4" />
            <text x="195" y="18" className="text-[8px] stroke-none fill-current font-mono">x̂</text>

            {/* Dense web mapping (simplified) */}
            <line x1="24" y1="55" x2="107" y2="45" strokeWidth="0.8" className="stroke-neutral-900 dark:stroke-neutral-100" />
            <line x1="113" y1="45" x2="196" y2="55" strokeWidth="0.8" className="stroke-neutral-900 dark:stroke-neutral-100" />
            
            <line x1="24" y1="35" x2="107" y2="45" strokeWidth="0.4" />
            <line x1="24" y1="75" x2="107" y2="45" strokeWidth="0.4" />
            <line x1="113" y1="45" x2="196" y2="35" strokeWidth="0.4" />
            <line x1="113" y1="45" x2="196" y2="75" strokeWidth="0.4" />
          </svg>
        ) : (
          <div className="text-xs text-neutral-400 font-mono">{alt}</div>
        )}
      </div>
      {caption && (
        <span className="text-xs text-neutral-400 dark:text-neutral-500 mt-2 text-center">
          {caption}
        </span>
      )}
    </PanelContainer>
  );
};

export const InteractivePanel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <PanelContainer className="col-span-1 md:col-span-2">
      {children}
    </PanelContainer>
  );
};
