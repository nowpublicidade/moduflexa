import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { purchaseSteps } from "@/data/demo-product";

/**
 * "Como funciona sua compra" — quatro passos com numeral fantasma.
 *
 * É o bloco que resolve a objeção central de um produto sob encomenda:
 * não sei o que acontece depois que eu clico. Reaproveita a linguagem de
 * numeral gigante e pálido que o one-page já usa nos andares, em vez de
 * inventar um estilo novo só para esta página.
 */
export function HowItWorks() {
  return (
    <section
      aria-labelledby="demo-como-funciona"
      style={{
        backgroundColor: "var(--color-off-white)",
        borderTop: "1px solid var(--color-hairline-10)",
        paddingBlock: "var(--section-padding-y)",
      }}
    >
      <Container>
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-orange uppercase">
            Compra tranquila
          </p>
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2
              id="demo-como-funciona"
              className="font-heading max-w-[18ch] text-[clamp(28px,4vw,42px)] leading-[1.08] font-medium tracking-[-0.03em] text-brand-navy"
            >
              Como funciona sua compra
            </h2>
            <p className="max-w-[46ch] text-[15px] leading-relaxed font-light text-text-body">
              Cada peça é feita sob encomenda, e você tem um consultor
              acompanhando do projeto à instalação.
            </p>
          </div>
        </Reveal>

        <ol
          className="mt-16 grid gap-x-10 gap-y-12"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          }}
        >
          {purchaseSteps.map((step, index) => (
            <Reveal key={step.number} index={index}>
              <li
                className="flex list-none flex-col gap-4 border-t pt-7"
                style={{ borderColor: "var(--color-hairline-12)" }}
              >
                <span
                  aria-hidden="true"
                  className="font-heading text-[44px] leading-none font-light tracking-[-0.04em]"
                  style={{ color: "var(--color-border)" }}
                >
                  {step.number}
                </span>
                <h3 className="font-heading text-[17px] leading-snug font-medium text-brand-navy">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed font-light text-text-body">
                  {step.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
