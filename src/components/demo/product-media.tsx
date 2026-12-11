import type { GalleryItem } from "@/data/demo-product";
import { withBasePath } from "@/lib/base-path";

type ProductMediaProps = {
  item: GalleryItem;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * <picture> com direção de arte no mesmo limiar que o resto do site usa
 * (min-width: 768px). Não usa next/image: o export estático desliga a
 * otimização, e aqui precisamos trocar o ARQUIVO por viewport, não só a
 * largura — exatamente o que o motion/image-before-after.tsx já faz.
 */
export function ProductMedia({
  item,
  sizes,
  priority = false,
  className,
}: ProductMediaProps) {
  const { desktop, mobile } = item;
  const fallback = desktop.png ?? desktop.webp ?? desktop.avif ?? "";

  return (
    <picture>
      {mobile ? (
        <>
          <source
            type="image/avif"
            media="(min-width: 768px)"
            srcSet={desktop.avif ? withBasePath(desktop.avif) : undefined}
          />
          <source
            type="image/webp"
            media="(min-width: 768px)"
            srcSet={desktop.webp ? withBasePath(desktop.webp) : undefined}
          />
          <source type="image/avif" srcSet={withBasePath(mobile.avif)} />
          <source type="image/webp" srcSet={withBasePath(mobile.webp)} />
        </>
      ) : (
        <>
          {desktop.avif ? (
            <source type="image/avif" srcSet={withBasePath(desktop.avif)} />
          ) : null}
          {desktop.webp ? (
            <source type="image/webp" srcSet={withBasePath(desktop.webp)} />
          ) : null}
        </>
      )}
      <img
        src={withBasePath(fallback)}
        alt={item.alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
