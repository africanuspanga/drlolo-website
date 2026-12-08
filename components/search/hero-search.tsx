"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IconSearch, IconPlus, IconX, IconArrowRight } from "@tabler/icons-react";
import { buildSearchIndex, searchProducts, SEARCH_SUGGESTIONS } from "@/lib/search";
import { getAdminProducts } from "@/lib/admin-storage";
import { useCart } from "@/lib/cart-context";

export function HeroSearch() {
  const router = useRouter();
  const { addItem } = useCart();
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [index, setIndex] = useState(() => buildSearchIndex());

  useEffect(() => {
    const admin = getAdminProducts();
    if (admin.length) setIndex(buildSearchIndex(admin));
  }, []);

  const results = useMemo(() => searchProducts(index, query, 6), [index, query]);
  const showPanel = open && query.trim().length > 0;

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const goToProducts = (q: string) => {
    const term = q.trim();
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  };

  return (
    <div ref={wrapRef} className="relative w-full max-w-xl">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          goToProducts(active >= 0 && results[active] ? results[active].name : query);
        }}
        className="flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-xl ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-[#c9a24d]"
      >
        <IconSearch size={20} className="shrink-0 text-[#2d6933]" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search products, e.g. Rapid Glow serum"
          aria-label="Search products"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-[#1f4a24] placeholder:text-[#5a7a5e]/70 outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActive(-1);
            }}
            aria-label="Clear search"
            className="rounded-full p-1.5 text-[#5a7a5e] hover:bg-[#f7f3ea]"
          >
            <IconX size={16} />
          </button>
        )}
        <button
          type="submit"
          className="shrink-0 rounded-full bg-[#2d6933] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1f4a24]"
        >
          Search
        </button>
      </form>

      {/* Quick suggestions */}
      <div className="mt-3 flex flex-wrap gap-2">
        {SEARCH_SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setQuery(s);
              setOpen(true);
              setActive(-1);
            }}
            className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-white/90 transition-colors hover:bg-white/20"
          >
            {s}
          </button>
        ))}
      </div>

      {showPanel && (
        <div className="absolute left-0 right-0 top-[3.75rem] z-40 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5">
          {results.length === 0 ? (
            <div className="p-5 text-sm text-[#5a7a5e]">
              No products found for <strong className="text-[#1f4a24]">“{query}”</strong>. Try
              “serum”, “soap” or a collection name, or ask us on WhatsApp.
            </div>
          ) : (
            <ul id={listId} role="listbox" className="max-h-[22rem] overflow-y-auto py-2">
              {results.map((item, i) => (
                <li
                  key={item.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  className={`flex items-center gap-3 px-4 py-2.5 ${i === active ? "bg-[#f7f3ea]" : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => goToProducts(item.name)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-black/5">
                      <Image src={item.image} alt="" fill sizes="44px" className="object-contain p-1" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[#1f4a24]">
                        {item.name}
                      </span>
                      <span className="block truncate text-xs text-[#5a7a5e]">{item.collection}</span>
                    </span>
                  </button>
                  {item.kind === "product" && (
                    <button
                      type="button"
                      onClick={() =>
                        addItem({ name: item.name, image: item.image, description: item.description })
                      }
                      aria-label={`Add ${item.name} to cart`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#2d6933] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1f4a24]"
                    >
                      <IconPlus size={14} />
                      Add
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            onClick={() => goToProducts(query)}
            className="flex w-full items-center justify-center gap-1 border-t border-gray-100 bg-[#fbf9f4] py-3 text-sm font-semibold text-[#2d6933] hover:text-[#c9a24d]"
          >
            See all results on Products page
            <IconArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
