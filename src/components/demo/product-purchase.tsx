"use client";

import { useState } from "react";
import { buildWhatsappHref } from "@/data/stores";
import { contact } from "@/data/site";
import { demoProduct, productOptions } from "@/data/demo-product";

const kicker =
  "text-[11px] font-semibold uppercase tracking-[0.2em] text-text-tertiary";

/**
 * Coluna de compra. A ordem dos blocos é a da referência, porque ela segue
 * a ordem das perguntas do comprador: o que é > quanto custa > como pago >
 * qual configuração > como compro > quando chega > quem me ajuda.
 */
export function ProductPurchase() {
  const [selection, setSelection] = useState<Record<string, string>>(() =>
    Object.fromEntries(productOptions.map((o) => [o.id, o.defaultValue])),
  );
  const [quantity, setQuantity] = useState(1);

  const configuration = productOptions
    .map((option) => {
      const value = option.values.find((v) => v.id === selection[option.id]);
      return `${option.label}: ${value?.label ?? "-"}`;
    })
    .join(" · ");

  return (
    <div className="flex flex-col">
      <p className={kicker}>{demoProduct.line}</p>

      <h1
        className="mt-3 font-heading text-[clamp(26px,3vw,34px)] leading-[1.12] font-light tracking-[-0.015em] text-brand-navy"
        style={{ paddingBottom: "0.2em", marginBottom: "-0.2em" }}
      >
        {demoProduct.name}
      </h1>

      <p className="mt-4 text-[14px] font-light text-text-muted">
        {demoProduct.shortSpec}
      </p>

      {/* Escada de preço: valor cheio > valor à vista em destaque >
          economia > parcelamento. Cada linha responde a um perfil de
          comprador diferente sem obrigar nenhum deles a calcular. */}
      <div
        className="mt-7 border-t pt-7"
        style={{ borderColor: "var(--color-hairline-10)" }}
      >
        <p className="font-heading text-[30px] leading-none font-semibold tracking-[-0.03em] text-brand-navy">
          {demoProduct.priceFull}
        </p>

        <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-[20px] font-medium tracking-[-0.01em] text-brand-orange-dark">
            {demoProduct.pricePix}
          </span>
          <span className="text-[13px] font-light text-text-muted">
            {demoProduct.pixNote}
          </span>
          <span className="text-[12px] font-medium text-brand-orange-dark">
            {demoProduct.pixSave}
          </span>
        </p>

        <p className="mt-1 text-[13px] font-light text-text-muted">
          {demoProduct.installments}
        </p>

        <p className="mt-4 text-[11px] font-semibold tracking-[0.16em] text-text-tertiary uppercase">
          {demoProduct.availability}
        </p>
      </div>

      <a
        href={buildWhatsappHref(contact.whatsapp)}
        target="_blank"
        rel="noreferrer"
        className="mt-6 flex min-h-11 items-center justify-between gap-3 rounded-pill px-5 py-3 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: "var(--color-brand-navy)" }}
      >
        {demoProduct.promo}
        <span aria-hidden="true">→</span>
      </a>

      <div className="mt-9 flex flex-col gap-7">
        {productOptions.map((option) => (
          <fieldset key={option.id} className="flex flex-col gap-3">
            <legend className={kicker}>{option.label}</legend>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => {
                const checked = selection[option.id] === value.id;
                return (
                  <label
                    key={value.id}
                    className="flex cursor-pointer items-center gap-2 px-4 py-2.5 transition-[border-color,background-color] duration-300"
                    style={{
                      border: "1px solid",
                      borderColor: checked
                        ? "var(--color-brand-navy)"
                        : "var(--color-hairline-12)",
                      backgroundColor: checked
                        ? "var(--color-brand-navy)"
                        : "transparent",
                      color: checked ? "#fff" : "var(--color-text-body)",
                    }}
                  >
                    <input
                      type="radio"
                      name={option.id}
                      value={value.id}
                      checked={checked}
                      onChange={() =>
                        setSelection((s) => ({ ...s, [option.id]: value.id }))
                      }
                      className="sr-only"
                    />
                    {value.swatch ? (
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 rounded-pill"
                        style={{
                          backgroundColor: value.swatch,
                          boxShadow: "inset 0 0 0 1px rgba(21,42,70,0.18)",
                        }}
                      />
                    ) : null}
                    <span className="text-[13px] font-medium">
                      {value.label}
                    </span>
                    {value.note ? (
                      <span
                        className="text-[11px] font-light"
                        style={{ opacity: 0.65 }}
                      >
                        {value.note}
                      </span>
                    ) : null}
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-9 flex flex-wrap items-stretch gap-3">
        <div
          className="flex items-center rounded-pill"
          style={{ border: "1px solid var(--color-hairline-14)", height: 56 }}
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Diminuir quantidade"
            className="h-full w-12 text-[18px] text-text-body transition-colors hover:text-brand-orange"
          >
            −
          </button>
          <span
            aria-live="polite"
            className="w-6 text-center text-[14px] font-medium text-brand-navy"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(9, q + 1))}
            aria-label="Aumentar quantidade"
            className="h-full w-12 text-[18px] text-text-body transition-colors hover:text-brand-orange"
          >
            +
          </button>
        </div>

        <a
          id="demo-cta-principal"
          href="#contato-demo"
          className="flex min-w-[200px] flex-1 items-center justify-center rounded-pill px-8 text-[14px] font-semibold tracking-[0.04em] text-white transition-colors"
          style={{ backgroundColor: "var(--color-brand-orange)", height: 56 }}
        >
          Solicitar este projeto
        </a>
      </div>

      <p className="mt-3 text-[12px] font-light text-text-tertiary">
        Configuração selecionada — {configuration}
      </p>

      {/* Painel de prazo: a referência coloca a informação chata (prazo,
          frete) ANTES do rodapé, colada no botão. É o que derruba a
          objeção no momento em que ela nasce. */}
      <div
        className="mt-6 flex flex-col gap-1 p-4"
        style={{
          border: "1px solid var(--color-hairline-10)",
          backgroundColor: "var(--color-cream)",
        }}
      >
        <p className="text-[13px] font-medium text-brand-navy">
          Instalação inclusa na Grande São Paulo
        </p>
        <p className="text-[13px] leading-relaxed font-light text-text-muted">
          Produção sob encomenda. O prazo é confirmado junto com a medição,
          antes de qualquer pagamento.
        </p>
      </div>

      <a
        href={buildWhatsappHref(contact.whatsapp)}
        target="_blank"
        rel="noreferrer"
        className="group mt-4 flex flex-col gap-2 p-5 transition-colors"
        style={{
          border: "1px solid var(--color-hairline-10)",
          backgroundColor: "var(--color-white)",
        }}
      >
        <span className={kicker}>Atendimento</span>
        <span className="font-heading text-[18px] font-medium text-brand-navy">
          Fale com um consultor
        </span>
        <span className="text-[13px] leading-relaxed font-light text-text-muted">
          Tire dúvidas de medida, acabamento e instalação, ou peça uma versão
          sob medida para o seu vão.
        </span>
        <span className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-pill px-5 text-[13px] font-semibold text-white" style={{ backgroundColor: "var(--color-whatsapp)" }}>
          Conversar pelo WhatsApp
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </a>

      <p className="mt-6 text-[11px] tracking-[0.1em] text-text-tertiary uppercase">
        SKU {demoProduct.sku}
      </p>
    </div>
  );
}
