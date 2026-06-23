"use client";

import React from "react";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { Timeline } from "@/components/Timeline";
import { Window } from "@/components/Window";
import { TextPanel, MathPanel, ImagePanel, InteractivePanel } from "@/components/Panels";
import { InteractiveXOR } from "@/components/InteractiveXOR";
import { InteractiveRiemann } from "@/components/InteractiveRiemann";
import { InteractiveDisentangle } from "@/components/InteractiveDisentangle";
import { InteractiveResNet } from "@/components/InteractiveResNet";
import { InteractiveAttention } from "@/components/InteractiveAttention";
import { InteractiveSaddle } from "@/components/InteractiveSaddle";

function DashboardContent() {
  const { t } = useLanguage();
  const mainRef = React.useRef<HTMLElement>(null);
  const sectionIds = ["winter", "uat", "manifold", "alexnet", "resnet", "transformer", "saddle", "arch"];
  const isScrolling = React.useRef(false);

  React.useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const handleWheel = (e: WheelEvent) => {
      // Bỏ qua nếu sự kiện cuộn quá nhỏ
      if (Math.abs(e.deltaY) < 15) return;

      e.preventDefault();

      if (isScrolling.current) return;

      const scrollPos = mainEl.scrollTop;
      const height = mainEl.clientHeight;
      const currentIndex = Math.round(scrollPos / height);

      let targetIndex = currentIndex;
      if (e.deltaY > 0) {
        targetIndex = Math.min(sectionIds.length - 1, currentIndex + 1);
      } else {
        targetIndex = Math.max(0, currentIndex - 1);
      }

      if (targetIndex !== currentIndex) {
        const targetEl = document.getElementById(sectionIds[targetIndex]);
        if (targetEl) {
          isScrolling.current = true;
          
          // Cuộn mượt đến phần tử đích
          mainEl.scrollTo({
            top: targetEl.offsetTop,
            behavior: "smooth",
          });

          // Khóa sự kiện cuộn trong 800ms để hoạt ảnh hoàn tất
          setTimeout(() => {
            isScrolling.current = false;
          }, 800);
        }
      }
    };

    mainEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      mainEl.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white dark:bg-black text-neutral-900 dark:text-neutral-50 antialiased font-sans">
      {/* Sidebar Timeline */}
      <Timeline />

      {/* Main Content Area */}
      <main ref={mainRef} className="flex-1 overflow-y-auto h-screen scroll-smooth md:px-6">
        
        {/* WINDOW 1: BÌNH MINH & MÙA ĐÔNG AI */}
        <section id="winter" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w1_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w1_time")}
              </span>
            </div>

            {/* Grid 3 cột: Text (3/8), Image (2/8), Interactive (3/8) */}
            <div className="grid grid-cols-1 lg:grid-cols-8 gap-6 items-stretch">
              <div className="lg:col-span-3 flex">
                <TextPanel
                  title={t("w1_text_title")}
                  text={t("w1_text_content")}
                />
              </div>
              <div className="lg:col-span-2 flex">
                <ImagePanel
                  src="perceptron"
                  alt="Perceptron architecture"
                  caption={t("w1_image_caption")}
                />
              </div>
              <div className="lg:col-span-3 flex">
                <InteractivePanel>
                  <InteractiveXOR />
                </InteractivePanel>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOW 2: ĐỊNH LÝ UAT – GIẤY KHAI SINH TOÁN HỌC */}
        <section id="uat" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w2_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w2_time")}
              </span>
            </div>

            {/* Grid 2 hàng: Hàng 1 (Text & Math) | Hàng 2 (Interactive full width) */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                <div className="lg:col-span-2 flex">
                  <TextPanel
                    title={t("w2_text_title")}
                    text={t("w2_text_content")}
                  />
                </div>
                <div className="lg:col-span-1 flex">
                  <MathPanel
                    formula="\hat{y} = f(x) \approx \sum_{i=1}^{N} \alpha_i \sigma(w_i^T x + b_i)"
                    description={t("w2_math_desc")}
                  />
                </div>
              </div>
              
              <div className="w-full">
                <InteractivePanel>
                  <div className="mb-3">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {t("w2_interactive_title")}
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {t("w2_interactive_desc")}
                    </p>
                  </div>
                  <InteractiveRiemann />
                </InteractivePanel>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOW 3: GIẢ THUYẾT ĐA TẠP */}
        <section id="manifold" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w3_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w3_time")}
              </span>
            </div>

            {/* Grid 2 cột: Left (Text + Image xếp dọc) | Right (Interactive) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="flex flex-col gap-6">
                <TextPanel
                  title={t("w3_text_title")}
                  text={t("w3_text_content")}
                />
                <ImagePanel
                  src="paper" // custom stylized SVG sketch
                  alt="Swiss Roll fold"
                  caption={t("w3_image_caption")}
                />
              </div>
              <div className="flex">
                <InteractivePanel>
                  <div className="mb-3">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {t("w3_interactive_title")}
                    </h4>
                  </div>
                  <InteractiveDisentangle />
                </InteractivePanel>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOW 4: CÚ HÍCH ALEXNET */}
        <section id="alexnet" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w4_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w4_time")}
              </span>
            </div>

            {/* Grid 2 cột: Text (2/5) | Image (3/5) */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
              <div className="lg:col-span-2 flex">
                <TextPanel
                  title={t("w4_text_title")}
                  text={t("w4_text_content")}
                />
              </div>
              <div className="lg:col-span-3 flex">
                <ImagePanel
                  src="alexnet"
                  alt="AlexNet hierarchical features"
                  caption={t("w4_image_caption")}
                />
            </div>
          </div>
        </div>
      </section>

        {/* WINDOW 4.1: THẢM HỌA KHÔNG GIAN – ĐẠO HÀM TIÊU BIẾN & RESNET */}
        <section id="resnet" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w41_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w41_time")}
              </span>
            </div>

            {/* Grid 2 cột: Left (Text + Math) | Right (Interactive) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="flex flex-col gap-6">
                <TextPanel
                  title={t("w41_text_title")}
                  text={t("w41_text_content")}
                />
                <MathPanel
                  formula="\frac{\partial y}{\partial x} = \frac{\partial F(x)}{\partial x} + 1"
                  description={t("w41_math_desc")}
                />
              </div>
              <div className="flex">
                <InteractivePanel>
                  <div className="mb-3">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {t("w41_interactive_title")}
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {t("w41_interactive_desc")}
                    </p>
                  </div>
                  <InteractiveResNet />
                </InteractivePanel>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOW 4.2: THẾ GIỚI QUAN SONG SONG – ĐỘT PHÁ TRANSFORMER */}
        <section id="transformer" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w42_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w42_time")}
              </span>
            </div>

            {/* Grid 2 hàng: Hàng 1 (Text + Math) | Hàng 2 (Interactive) */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                <div className="lg:col-span-2 flex">
                  <TextPanel
                    title={t("w42_text_title")}
                    text={t("w42_text_content")}
                  />
                </div>
                <div className="lg:col-span-1 flex">
                  <MathPanel
                    formula="\text{Attention}(Q, K, V) = \text{Softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V"
                    description={t("w42_math_desc")}
                  />
                </div>
              </div>
              
              <div className="w-full">
                <InteractivePanel>
                  <div className="mb-3">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {t("w42_interactive_title")}
                    </h4>
                  </div>
                  <InteractiveAttention />
                </InteractivePanel>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOW 4.3: HÌNH HỌC TỐI ƯU – BẢN CHẤT CỦA SADDLE POINTS */}
        <section id="saddle" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w43_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w43_time")}
              </span>
            </div>

            {/* Grid 3 cột: Text | Math | Interactive 3D */}
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 items-stretch">
              <div className="lg:col-span-2 flex">
                <TextPanel
                  title={t("w43_text_title")}
                  text={t("w43_text_content")}
                />
              </div>
              <div className="lg:col-span-2 flex">
                <MathPanel
                  formula="H = \nabla^2 f(x) \quad ; \quad \lambda_{pos} > 0, \, \lambda_{neg} < 0"
                  description={t("w43_math_desc")}
                />
              </div>
              <div className="lg:col-span-3 flex">
                <InteractivePanel>
                  <div className="mb-2">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                      {t("w43_interactive_title")}
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {t("w43_interactive_desc")}
                    </p>
                  </div>
                  <InteractiveSaddle />
                </InteractivePanel>
              </div>
            </div>
          </div>
        </section>

        {/* WINDOW 5: KỶ NGUYÊN MINH BẠCH */}
        <section id="arch" className="min-h-screen py-16 px-4 md:px-8 border-b border-neutral-100 dark:border-neutral-900 flex flex-col justify-center snap-start snap-always">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
                {t("w5_title")}
              </h2>
              <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200/60 dark:border-neutral-800 px-2 py-0.5 rounded">
                {t("w5_time")}
              </span>
            </div>

            {/* Grid 2 hàng: Hàng 1 (Text Full) | Hàng 2 (Math 1/3 + Image 2/3) */}
            <div className="space-y-6">
              <div className="w-full">
                <TextPanel
                  title={t("w5_text_title")}
                  text={t("w5_text_content")}
                />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                <div className="lg:col-span-1 flex">
                  <MathPanel
                    formula="x \approx \hat{x} = b_{dec} + \sum_{i=1}^{M} f_i(x) W_{dec}[:, i]"
                    description={t("w5_math_desc")}
                  />
                </div>
                <div className="lg:col-span-2 flex">
                  <ImagePanel
                    src="sae"
                    alt="Sparse Autoencoder representation"
                    caption={t("w5_image_caption")}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Flow Summary */}
        <footer className="p-8 md:p-12 border-t border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-950/20 text-center">
          <p className="text-xs max-w-2xl mx-auto leading-relaxed text-neutral-500 dark:text-neutral-400 font-mono">
            {t("summary_flow")}
          </p>
        </footer>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <DashboardContent />
    </LanguageProvider>
  );
}
