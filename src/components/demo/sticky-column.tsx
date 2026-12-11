"use client";

import { useRef, type ReactNode } from "react";
import { useBottomSticky } from "@/lib/motion/use-bottom-sticky";

const HEADER_OFFSET = 100;

/** Coluna de compra fixa, presa pelo pé quando é mais alta que a tela. */
export function StickyColumn({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const top = useBottomSticky(ref, HEADER_OFFSET);

  return (
    <div
      ref={ref}
      style={{ position: "sticky", top, alignSelf: "start" }}
    >
      {children}
    </div>
  );
}
