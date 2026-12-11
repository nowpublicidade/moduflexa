import { specSections } from "@/data/demo-product";

/**
 * Acordeão de três colunas — título | resumo | alternador. O resumo é o
 * detalhe que faz a diferença: a linha fechada já informa, então o usuário
 * só abre o que interessa, em vez de abrir tudo para descobrir o que tem.
 *
 * <details>/<summary> nativo: abre sem JavaScript e já vem com semântica
 * de expansão para leitor de tela.
 */
export function SpecAccordion() {
  return (
    <div
      className="mt-14 border-t"
      style={{ borderColor: "var(--color-hairline-12)" }}
    >
      {specSections.map((section) => (
        <details
          key={section.id}
          name="demo-specs"
          className="group border-b"
          style={{ borderColor: "var(--color-hairline-12)" }}
        >
          <summary className="flex cursor-pointer list-none items-baseline gap-4 py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-heading w-[min(34%,200px)] shrink-0 text-[17px] font-medium text-brand-navy">
              {section.title}
            </span>
            <span className="flex-1 text-[13.5px] font-light text-text-muted">
              {section.summary}
            </span>
            <span
              aria-hidden="true"
              className="relative h-8 w-8 shrink-0 self-center rounded-pill transition-colors group-open:bg-brand-navy"
              style={{ border: "1px solid var(--color-hairline-14)" }}
            >
              <span className="absolute top-1/2 left-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-brand-navy transition-colors group-open:bg-white" />
              <span className="absolute top-1/2 left-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-brand-navy transition-[transform,background-color] duration-300 group-open:scale-y-0 group-open:bg-white" />
            </span>
          </summary>

          <div className="flex flex-col gap-5 pt-1 pb-9 md:pl-[min(34%,200px)]">
            {section.body.map((block, index) => (
              <div key={index} className="flex flex-col gap-2">
                {block.heading ? (
                  <h3 className="text-[11px] font-semibold tracking-[0.18em] text-text-tertiary uppercase">
                    {block.heading}
                  </h3>
                ) : null}
                {block.text ? (
                  <p className="max-w-[62ch] text-[15px] leading-relaxed font-light text-text-body">
                    {block.text}
                  </p>
                ) : null}
                {block.items ? (
                  <ul className="flex flex-col gap-2">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex max-w-[62ch] gap-3 text-[15px] leading-relaxed font-light text-text-body"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-px w-3 shrink-0"
                          style={{ backgroundColor: "var(--color-brand-orange)" }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            {section.placeholder ? (
              <p className="text-[12px] tracking-[0.1em] text-brand-orange-dark uppercase">
                Conteúdo de exemplo — a confirmar com o cliente
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
