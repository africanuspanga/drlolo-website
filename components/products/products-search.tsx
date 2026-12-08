"use client";

import Image from "next/image";
import Link from "next/link";
import { IconSearch, IconX, IconPlus, IconBrandWhatsapp } from "@tabler/icons-react";
import { SEARCH_SUGGESTIONS, whatsappOrderLink, type SearchItem } from "@/lib/search";
import { WHATSAPP_LINK } from "@/lib/constants";
import { useCart } from "@/lib/cart-context";

export function ProductsSearchBar({
  query,
  onChange,
  resultCount,
}: {
  query: string;
  onChange: (q: string) => void;
  resultCount: number;
}) {
  const hasQuery = query.trim().length > 0;
  return (
    <div className="sticky top-24 md:top-28 z-30 mx-auto mb-12 max-w-2xl">
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-lg ring-1 ring-[#c9a24d]/30 focus-within:ring-2 focus-within:ring-[#2d6933]"
      >
        <IconSearch size={20} className="shrink-0 text-[#2d6933]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search serums, creams, soaps, collections…"
          aria-label="Search products"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-[#1f4a24] placeholder:text-[#5a7a5e]/70 outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm text-[#5a7a5e] hover:bg-[#f7f3ea]"
          >
            <IconX size={16} />
            Clear
          </button>
        )}
      </form>
      <div className="mt-3 flex flex-wrap justify-center gap-2" aria-live="polite">
        {hasQuery ? (
          <p className="text-sm text-[#5a7a5e]">
            {resultCount} {resultCount === 1 ? "result" : "results"} for{" "}
            <strong className="text-[#1f4a24]">“{query.trim()}”</strong>
          </p>
        ) : (
          SEARCH_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange(s)}
              className="rounded-full border border-[#c9a24d]/30 bg-[#f7f3ea] px-3 py-1 text-xs text-[#1f4a24] transition-colors hover:border-[#2d6933]"
            >
              {s}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export function ProductsSearchResults({
  results,
  query,
  onClear,
}: {
  results: SearchItem[];
  query: string;
  onClear: () => void;
}) {
  const { addItem } = useCart();

  if (results.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-[#f7f3ea] p-10 text-center">
        <h3 className="mb-2 text-xl font-semibold text-[#1f4a24]">
          No products found for “{query.trim()}”
        </h3>
        <p className="mb-6 text-sm text-[#5a7a5e]">
          Try a simpler word like “serum”, “soap” or “cream”, or ask us directly. We may have it in
          the shop.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border-2 border-[#2d6933] px-5 py-2.5 text-sm font-semibold text-[#2d6933] hover:bg-[#2d6933] hover:text-white"
          >
            Show all products
          </button>
          <Link
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#2d6933] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f4a24]"
          >
            <IconBrandWhatsapp size={18} />
            Ask on WhatsApp
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {results.map((item) => (
        <div
          key={item.id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-[#c9a24d]/10 bg-[#f7f3ea] transition-all hover:border-[#c9a24d]/30 hover:shadow-lg"
        >
          <div className="relative h-52 overflow-hidden border-b border-gray-50 bg-white">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col p-6">
            <span className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#c9a24d]">
              {item.collection}
            </span>
            <h4 className="mb-2 text-lg font-semibold text-[#1f4a24]">{item.name}</h4>
            <p className="mb-4 flex-1 text-sm text-[#5a7a5e]">{item.description}</p>
            <div className="mt-auto flex flex-wrap items-center gap-2">
              <Link
                href={whatsappOrderLink(item.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#2d6933] transition-colors hover:text-[#c9a24d]"
              >
                <IconBrandWhatsapp size={18} />
                Order on WhatsApp
              </Link>
              {item.kind === "product" && (
                <button
                  type="button"
                  onClick={() =>
                    addItem({ name: item.name, image: item.image, description: item.description })
                  }
                  className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#2d6933] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1f4a24]"
                >
                  <IconPlus size={14} />
                  Add
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
