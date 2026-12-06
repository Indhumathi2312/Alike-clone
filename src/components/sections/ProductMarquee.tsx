import Image from "next/image";
import { MARQUEE_PRODUCTS } from "@/data/landing";

function ProductCardList({
  isCopy = false,
}: {
  isCopy?: boolean;
}) {
  return (
    <ul
      className={`flex shrink-0 gap-4 pr-4 ${
        isCopy ? "product-marquee-copy" : ""
      }`}
      aria-hidden={isCopy || undefined}
    >
      {MARQUEE_PRODUCTS.map((product, idx) => (
        <li
          key={`${isCopy ? "copy" : "main"}-${product.title}`}
          className="flex w-[217.6px] shrink-0 flex-col gap-4"
        >
          <Image
            src={product.src}
            alt=""
            width={218}
            height={218}
            sizes="218px"
            loading={!isCopy && idx === 0 ? "eager" : "lazy"}
            className="aspect-square w-full rounded-[20px] border-[0.5px] border-black/15 object-cover"
            draggable={false}
          />
          <div className="flex items-start gap-1 text-background">
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-[13px] leading-[1.4] font-medium tracking-[-0.13px] opacity-60">
                {product.category}
              </p>
              <p className="text-[15px] leading-[1.4] font-medium tracking-[-0.15px]">
                {product.title}
              </p>
            </div>
            <p className="shrink-0 text-[15px] leading-[1.4] font-medium tracking-[-0.15px] whitespace-nowrap opacity-50">
              {product.price}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProductMarquee() {
  return (
    <div className="product-marquee -mx-6 w-[calc(100%+3rem)]">
      <div className="product-marquee-track flex w-max">
        <ProductCardList />
        <ProductCardList isCopy />
      </div>
    </div>
  );
}
