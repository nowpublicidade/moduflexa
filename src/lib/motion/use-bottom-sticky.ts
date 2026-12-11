"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * `top` para uma coluna fixa MAIS ALTA que a viewport.
 *
 * Com `position: sticky; top: 0`, um elemento mais alto que a tela gruda
 * assim que o topo dele chega a 0 — e o rodapé do elemento nunca é
 * alcançado por scroll. O jeito certo é um `top` NEGATIVO igual ao
 * excedente: o bloco rola junto até revelar a última linha e só então
 * prende, pelo pé.
 *
 * O valor depende da altura do conteúdo e da janela, então é medido com
 * ResizeObserver — sem listener de scroll e sem rAF: a altura só muda em
 * resize/reflow, não a cada frame.
 */
export function useBottomSticky(
  ref: RefObject<HTMLElement | null>,
  offset = 0,
): number {
  const [top, setTop] = useState(offset);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => {
      const excess = element.offsetHeight - window.innerHeight + offset;
      setTop(excess > 0 ? -excess : offset);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref, offset]);

  return top;
}
