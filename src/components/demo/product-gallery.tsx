"use client";

import { useEffect, useRef, useState } from "react";
import { ProductMedia } from "@/components/demo/product-media";
import { gallery } from "@/data/demo-product";
import { useReducedMotion } from "@/lib/motion/use-reduced-motion";

/**
 * Galeria com dois comportamentos, uma só marcação.
 *
 * Desktop — pilha vertical com miniaturas-âncora, o padrão da referência:
 * todas as fotos na página, quem rola vê o produto inteiro sem clicar, e as
 * miniaturas navegam até cada uma. É esse empilhamento que faz a coluna
 * esquerda ser a mais alta, condição para a coluna de compra fixa funcionar.
 *
 * Mobile — a MESMA lista vira carrossel com scroll-snap horizontal. Em
 * coluna única, empilhar quatro fotos de 281px joga o preço para quase
 * 1.400px de rolagem: o visitante percorre a página inteira de fotos antes
 * de saber quanto custa. No carrossel a galeria ocupa uma tela e o bloco de
 * compra sobe junto.
 *
 * A troca é só de eixo (flex-row + snap vs. flex-col): nenhum conteúdo é
 * duplicado nem escondido, e a ordem do DOM continua a mesma para leitor
 * de tela.
 *
 * A foto ativa sai de um IntersectionObserver que escolhe a de maior área
 * visível — serve aos dois eixos, e não abre listener de scroll: o site
 * tem um único, no scroll-engine.
 */
export function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const figuresRef = useRef<(HTMLElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const figures = figuresRef.current.filter(
      (node): node is HTMLElement => node !== null,
    );
    if (figures.length === 0) return;

    const ratios = new Map<Element, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.intersectionRatio);
        }

        let best = -1;
        let bestIndex = 0;
        figures.forEach((node, index) => {
          const ratio = ratios.get(node) ?? 0;
          if (ratio > best) {
            best = ratio;
            bestIndex = index;
          }
        });

        if (best > 0) setActiveIndex(bestIndex);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    figures.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    figuresRef.current[index]?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
      inline: "center",
    });
  };

  return (
    <div className="flex gap-4">
      {/* Trilha de miniaturas — fixa, para continuar acessível enquanto a
          pilha rola. Fora do celular: lá a coluna comeria um quarto da
          largura útil, e o próprio carrossel já é a navegação. */}
      <nav
        aria-label="Imagens do produto"
        className="hidden shrink-0 md:block"
        style={{ width: 84, position: "sticky", top: 120, alignSelf: "start" }}
      >
        <ul className="flex flex-col gap-3">
          {gallery.map((item, index) => {
            const active = index === activeIndex;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  aria-current={active ? "true" : undefined}
                  className="relative block h-[84px] w-[84px] overflow-hidden transition-[border-color,opacity] duration-300"
                  style={{
                    border: "1px solid",
                    borderColor: active
                      ? "var(--color-brand-navy)"
                      : "var(--color-hairline-12)",
                    opacity: active ? 1 : 0.55,
                    backgroundColor: "var(--color-cream)",
                  }}
                >
                  <ProductMedia
                    item={item}
                    sizes="84px"
                    className="h-full w-full object-cover"
                  />
                  <span className="sr-only">Ir para: {item.alt}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain md:snap-none md:flex-col md:overflow-x-visible [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {gallery.map((item, index) => (
            <figure
              key={item.id}
              ref={(node) => {
                figuresRef.current[index] = node;
              }}
              className="relative m-0 w-full shrink-0 snap-center overflow-hidden md:w-auto md:shrink"
              style={{
                aspectRatio: "4 / 3",
                backgroundColor: "var(--color-cream)",
              }}
            >
              <ProductMedia
                item={item}
                sizes="(min-width: 768px) 58vw, 100vw"
                priority={index === 0}
                className="h-full w-full object-cover"
              />
            </figure>
          ))}
        </div>

        {/* Indicador do carrossel — só faz sentido no eixo horizontal. */}
        <div className="flex items-center justify-center gap-2 md:hidden">
          {gallery.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para a imagem ${index + 1} de ${gallery.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className="h-11 px-1"
            >
              <span
                className="block h-[3px] transition-[width,background-color] duration-300"
                style={{
                  width: index === activeIndex ? 24 : 10,
                  backgroundColor:
                    index === activeIndex
                      ? "var(--color-brand-orange)"
                      : "var(--color-border)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
