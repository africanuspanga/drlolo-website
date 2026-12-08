import {
  PRODUCT_COLLECTIONS,
  PRODUCT_CATEGORIES,
  FEATURED_PRODUCTS,
  WHATSAPP_NUMBER,
} from "@/lib/constants";
import type { AdminProduct } from "@/lib/admin-storage";

export interface SearchItem {
  id: string;
  name: string;
  collection: string;
  description: string;
  image: string;
  kind: "product" | "collection" | "category";
  /** Extra words that should match (synonyms, Swahili terms, spelling variants). */
  keywords: string;
}

// Swahili + common alternative words so customers find products the way they type them.
const SYNONYMS: Record<string, string> = {
  soap: "sabuni",
  oil: "mafuta",
  lotion: "losheni lotioni mafuta ya mwili",
  cream: "krimu kirimu",
  serum: "seramu",
  "shower gel": "sabuni ya maji body wash",
  whitening: "whiten white kung'arisha ngozi lightening brightening",
  glow: "kung'aa",
  slim: "slimming kupunguza uzito weight loss diet",
  set: "box kit full set",
  face: "uso",
  body: "mwili",
  miranda: "mirandy",
  mirandy: "miranda",
  telesa: "pink",
  acne: "chunusi pimples dark spots madoa",
};

function synonymsFor(text: string): string {
  const lower = text.toLowerCase();
  return Object.entries(SYNONYMS)
    .filter(([word]) => lower.includes(word))
    .map(([, extra]) => extra)
    .join(" ");
}

function makeItem(item: Omit<SearchItem, "keywords"> & { keywords?: string }): SearchItem {
  const base = `${item.name} ${item.collection} ${item.description}`;
  return { ...item, keywords: `${item.keywords ?? ""} ${synonymsFor(base)}`.trim() };
}

/** Every searchable product, built from the site's product data. */
export function buildSearchIndex(adminProducts: AdminProduct[] = []): SearchItem[] {
  const items: SearchItem[] = [];
  const seen = new Set<string>();
  const push = (item: SearchItem) => {
    const key = item.name.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    items.push(item);
  };

  for (const c of PRODUCT_COLLECTIONS) {
    for (const name of c.items) {
      const featured = FEATURED_PRODUCTS.find((p) => p.name === name);
      push(
        makeItem({
          id: `${c.id}-${name}`,
          name,
          collection: c.title,
          description: featured?.description ?? `Part of the ${c.title}.`,
          image: c.image,
          kind: "product",
        })
      );
    }
  }

  for (const p of FEATURED_PRODUCTS) {
    push(
      makeItem({
        id: `featured-${p.name}`,
        name: p.name,
        collection: "Featured",
        description: p.description,
        image: p.image,
        kind: "product",
      })
    );
  }

  for (const p of adminProducts) {
    push(
      makeItem({
        id: `admin-${p.id}`,
        name: p.name,
        collection: p.collection || "New Arrival",
        description: p.description,
        image: p.image || "/dr-lolo-logo.webp",
        kind: "product",
      })
    );
  }

  for (const c of PRODUCT_COLLECTIONS) {
    push(
      makeItem({
        id: `collection-${c.id}`,
        name: c.title,
        collection: "Collection",
        description: c.description,
        image: c.image,
        kind: "collection",
      })
    );
  }

  for (const c of PRODUCT_CATEGORIES) {
    push(
      makeItem({
        id: `category-${c.id}`,
        name: c.title,
        collection: "Category",
        description: c.description,
        image: c.image,
        kind: "category",
      })
    );
  }

  return items;
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9' ]+/g, " ");
}

/**
 * Ranked search. Every word typed must match somewhere (name, collection,
 * description or keywords); matches in the product name rank highest.
 */
export function searchProducts(index: SearchItem[], query: string, limit?: number): SearchItem[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of index) {
    const name = normalize(item.name);
    const collection = normalize(item.collection);
    const rest = normalize(`${item.description} ${item.keywords}`);
    let score = 0;
    let all = true;
    for (const t of terms) {
      const nameWords = name.split(" ");
      if (nameWords.some((w) => w.startsWith(t))) score += 10;
      else if (name.includes(t)) score += 6;
      else if (collection.includes(t)) score += 4;
      else if (rest.includes(t)) score += 1;
      else {
        all = false;
        break;
      }
    }
    if (!all) continue;
    if (name.startsWith(normalize(query).trim())) score += 5;
    if (item.kind === "product") score += 1;
    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name));
  const results = scored.map((s) => s.item);
  return limit ? results.slice(0, limit) : results;
}

/** WhatsApp link with a ready-made order message for one product. */
export function whatsappOrderLink(productName: string): string {
  const text = `Hello Dr Lolo Cosmetics, I would like to order: ${productName}. Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const SEARCH_SUGGESTIONS = ["Rapid Glow", "Serum", "Face cream", "Soap", "Shower gel", "Rana Slim"];
