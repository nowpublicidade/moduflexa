import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { pairings } from "@/data/demo-product";
import { withBasePath } from "@/lib/base-path";

/** "Complete o ambiente" — venda cruzada depois da decisão, nunca antes. */
export function RoomPairings() {
  return (
    <section
      aria-labelledby="demo-complete"
      style={{
        backgroundColor: "var(--color-white)",
        paddingBlock: "var(--section-padding-y)",
      }}
    >
      <Container>
        <Reveal>
          <div
            className="flex flex-wrap items-baseline justify-between gap-4 border-b pb-6"
            style={{ borderColor: "var(--color-hairline-12)" }}
          >
            <div className="flex flex-col gap-2">
              <h2
                id="demo-complete"
                className="font-heading text-[clamp(22px,2.4vw,28px)] font-semibold tracking-[-0.03em] text-brand-navy"
              >
                Complete o ambiente
              </h2>
              <p className="text-[14px] font-light text-text-muted">
                Peças da mesma linha, com o mesmo acabamento.
              </p>
            </div>
            <Link
              href="/#produtos"
              className="text-[12px] font-semibold tracking-[0.12em] text-brand-navy uppercase transition-colors hover:text-brand-orange"
            >
              Ver todos
            </Link>
          </div>
        </Reveal>

        <div
          className="mt-10 grid gap-8"
          style={{
            // Teto de 320px: com só duas peças, auto-fit em 1fr esticaria
            // cada card até meia tela e a grade perderia a escala de
            // catálogo. O limite mantém o card com cara de card.
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 320px))",
            justifyContent: "start",
          }}
        >
          {pairings.map((item, index) => (
            <Reveal key={item.name} index={index}>
              <article className="group flex flex-col">
                <div
                  className="relative aspect-square overflow-hidden"
                  style={{ backgroundColor: "var(--color-cream)" }}
                >
                  <Image
                    src={withBasePath(item.image)}
                    alt={item.name}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="font-heading mt-5 text-[17px] font-medium text-brand-navy">
                  {item.name}
                </h3>
                <p className="mt-1 text-[13px] font-light text-text-muted">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
