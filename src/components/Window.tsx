"use client";

import React from "react";

interface WindowProps {
  id: string;
  title: string;
  timeTag: string;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ id, title, timeTag, children }) => {
  return (
    <section
      id={id}
      className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center scroll-mt-6"
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
            {title}
          </h2>
          <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
            {timeTag}
          </span>
        </div>

        {/* Content Panels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {children}
        </div>
      </div>
    </section>
  );
};
