import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { testimonials } from "@/data/demo-product";

/**
 * Prova social no fim da página, depois de toda a informação técnica.
 *
 * ATENÇÃO: os textos são FICTÍCIOS, escritos para demonstrar o layout.
 * Nenhum depoimento real foi inventado nem atribuído a pessoa existente —
 * ver data/demo-product.ts. Substituir por avaliações verificadas antes de
 * publicar.
 */
export function Testimonials() {
  return (
    <section
      aria-labelledby="demo-depoimentos"
      style={{
        backgroundColor: "var(--color-off-white)",
        paddingBlock: "var(--section-padding-y)",
      }}
    >
      <Container>
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-orange uppercase">
            Clientes Moduflexa
          </p>
          <h2
            id="demo-depoimentos"
            className="font-heading mt-5 max-w-[20ch] text-[clamp(26px,3.4vw,38px)] leading-[1.1] font-semibold tracking-[-0.03em] text-brand-navy"
          >
            O que dizem quem já instalou
          </h2>
          <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed font-light text-text-body">
            Bloco de exemplo. Os textos abaixo são fictícios e existem apenas
            para demonstrar o formato — substituir por avaliações reais antes
            da publicação.
          </p>
        </Reveal>

        <div
          className="mt-14 grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {testimonials.map((item, index) => (
            <Reveal key={item.quote} index={index}>
              <figure
                className="flex h-full flex-col gap-6 p-7"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-hairline-10)",
                }}
              >
                <blockquote className="text-[15px] leading-relaxed font-light text-text-body">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-auto flex flex-col gap-1">
                  <span className="text-[13px] font-medium text-brand-navy">
                    {item.author}
                  </span>
                  <span className="text-[12px] font-light text-text-tertiary">
                    {item.context}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
