"use client";

import { useEffect, useState } from "react";
import { demoProduct } from "@/data/demo-product";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";

/**
 * Barra de compra que entra quando o CTA principal sai de vista.
 *
 * Observa o próprio botão com IntersectionObserver — nada de um segundo
 * listener de scroll: o scroll-engine do site é único por design, e aqui
 * não precisamos de posição contínua, só de "saiu / voltou".
 */
export function StickyBuyBar() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const cta = document.getElementById("demo-cta-principal");
    if (!cta) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    observer.observe(cta);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-center"
      style={{ padding: "clamp(12px,2vw,20px)" }}
    >
      <div
        className="pointer-events-auto flex w-full max-w-[640px] items-center gap-4 px-5 py-3"
        style={{
          backgroundColor: "rgba(255,255,255,0.96)",
          border: "1px solid var(--color-hairline-12)",
          boxShadow: "var(--shadow-soft)",
          backdropFilter: "blur(10px)",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(120%)",
          visibility: visible ? "visible" : "hidden",
          transition: reduceMotion
            ? "none"
            : "opacity 0.35s cubic-bezier(0.22,1,0.36,1), transform 0.45s cubic-bezier(0.22,1,0.36,1), visibility 0.45s",
        }}
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[13px] font-medium text-brand-navy">
            {demoProduct.name}
          </span>
          <span className="text-[12px] font-light text-text-muted">
            {demoProduct.priceFull} · {demoProduct.pricePix} no PIX
          </span>
        </div>

        <a
          href="#contato-demo"
          tabIndex={visible ? 0 : -1}
          className="flex min-h-11 shrink-0 items-center justify-center rounded-pill px-6 text-[13px] font-semibold text-white"
          style={{ backgroundColor: "var(--color-brand-orange)" }}
        >
          Solicitar projeto
        </a>
      </div>
    </div>
  );
}
