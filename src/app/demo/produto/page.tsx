import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductGallery } from "@/components/demo/product-gallery";
import { ProductPurchase } from "@/components/demo/product-purchase";
import { SpecAccordion } from "@/components/demo/spec-accordion";
import { HowItWorks } from "@/components/demo/how-it-works";
import { RoomPairings } from "@/components/demo/room-pairings";
import { Testimonials } from "@/components/demo/testimonials";
import { StickyBuyBar } from "@/components/demo/sticky-buy-bar";
import { StickyColumn } from "@/components/demo/sticky-column";
import { demoProduct } from "@/data/demo-product";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Demonstração — página de produto | ${siteConfig.name}`,
  description:
    "Protótipo de página de produto para a Moduflexa, com a arquitetura de uma PDP de alto padrão.",
  robots: { index: false, follow: false },
};

/**
 * DEMONSTRAÇÃO de página de produto (/demo/produto).
 *
 * Não faz parte do one-page nem está linkada a partir dele: é um protótipo
 * navegável para apresentar ao cliente. A arquitetura foi mapeada da
 * página de referência (attuadesign.com.br, dez/2026); a pele é 100%
 * Moduflexa — tokens de styles/tokens.css, Poppins/Jost, raio zero exceto
 * pílulas, mesmos componentes de Reveal e Container do site.
 */
export default function DemoProductPage() {
  return (
    <>
      <a
        href="#demo-conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-pill focus:bg-brand-navy focus:px-6 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header alwaysSolid />

      <main
        id="demo-conteudo"
        style={{ backgroundColor: "var(--color-white)" }}
      >
        {/* Faixa de protótipo — deixa explícito, para quem recebe o link,
            que preços, prazos e depoimentos são de exemplo. */}
        <div
          style={{
            backgroundColor: "var(--color-brand-navy)",
            paddingTop: "clamp(68px,8vw,84px)",
          }}
        >
          <Container>
            <p className="py-3 text-[12px] leading-relaxed font-light text-white/75">
              <span className="font-semibold tracking-[0.14em] text-brand-orange uppercase">
                Protótipo
              </span>{" "}
              — demonstração de página de produto. Condições comerciais,
              prazos, medidas e depoimentos são exemplos de diagramação e
              precisam de confirmação antes de ir ao ar.
            </p>
          </Container>
        </div>

        <Container>
          <nav aria-label="Trilha de navegação" className="py-5">
            <ol className="flex flex-wrap items-center gap-2 text-[12px] font-light text-text-muted">
              {demoProduct.breadcrumb.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <a
                    href={crumb.href}
                    className="transition-colors hover:text-brand-orange"
                  >
                    {crumb.label}
                  </a>
                  <span aria-hidden="true" className="text-text-tertiary">
                    /
                  </span>
                </li>
              ))}
              <li aria-current="page" className="text-brand-navy">
                {demoProduct.name}
              </li>
            </ol>
          </nav>

          {/* Divisão 62/38 com a coluna de compra fixa. A referência usa
              70/30; aqui a coluna é um pouco mais larga porque a Moduflexa
              tem quatro grupos de opção contra um da poltrona.
              
              Grid, não flex, por causa da ordem no celular. Em coluna única
              a ordem do DOM manda — galeria, compra, especificações — que é
              a ordem certa: o preço não pode ficar atrás de quatro fotos e
              quatro acordeões. No desktop o posicionamento explícito devolve
              as especificações para baixo da galeria, com a coluna de compra
              atravessando as duas linhas (é isso que mantém o sticky preso
              ao lado do conteúdo todo). */}
          <div
            className="grid grid-cols-[minmax(0,1fr)] gap-10 pb-6 md:grid-cols-[62%_38%] md:gap-x-0"
          >
            <div className="min-w-0 md:[grid-area:1/1/2/2]">
              <ProductGallery />
            </div>

            <div className="md:[grid-area:1/2/3/3] md:pl-[clamp(32px,4vw,64px)]">
              <StickyColumn>
                <ProductPurchase />
              </StickyColumn>
            </div>

            <div className="min-w-0 md:[grid-area:2/1/3/2]">
              <SpecAccordion />
            </div>
          </div>
        </Container>

        <HowItWorks />
        <RoomPairings />
        <Testimonials />

        <section
          id="contato-demo"
          aria-labelledby="demo-fechamento"
          style={{
            backgroundColor: "var(--color-brand-navy)",
            paddingBlock: "var(--section-padding-y)",
          }}
        >
          <Container>
            <div className="flex max-w-[52ch] flex-col gap-6">
              <h2
                id="demo-fechamento"
                className="font-heading text-[clamp(26px,3.4vw,38px)] leading-[1.1] font-semibold tracking-[-0.03em] text-white"
              >
                Vamos medir o seu ambiente?
              </h2>
              <p className="text-[15px] leading-relaxed font-light text-white/70">
                O projeto começa com a medição. A partir dela confirmamos
                configuração, prazo e valor final — sem compromisso.
              </p>
              <Link
                href="/#contato"
                className="inline-flex min-h-11 w-fit items-center justify-center rounded-pill px-8 py-4 text-[14px] font-semibold tracking-[0.04em] text-white"
                style={{ backgroundColor: "var(--color-brand-orange)" }}
              >
                Falar com um consultor
              </Link>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
      <StickyBuyBar />
    </>
  );
}
