import { describe, it, expect } from "vitest";
import { containsPattern, normalizeSearchQuery } from "@/lib/search-query";
import {
  categoryHref,
  filterKey,
  hasFilterParams,
  pageParam,
  parseCategoryParams,
  parseRange,
} from "@/lib/category-filters";

describe("normalizeSearchQuery", () => {
  it("trims, collapses whitespace and caps the length", () => {
    expect(normalizeSearchQuery("  poon   hill \n")).toBe("poon hill");
    expect(normalizeSearchQuery(undefined)).toBe("");
    expect(normalizeSearchQuery("x".repeat(500))).toHaveLength(100);
  });
});

describe("containsPattern", () => {
  it("wraps the text for a substring match", () => {
    expect(containsPattern("poon hill")).toBe("%poon hill%");
  });

  it("matches the user's own wildcards literally", () => {
    expect(containsPattern("50%_off\\")).toBe("%50\\%\\_off\\\\%");
  });
});

describe("category filters", () => {
  const known = { regions: ["Annapurna Region", "Everest Region"], difficulties: ["easy", "moderate"] };

  it("keeps only offered values and reads the page", () => {
    const { filters, page } = parseCategoryParams(
      { region: "Annapurna Region", difficulty: "impossible", duration: "8-12", price: "999999", rating: "4", q: "  mardi ", page: "3" },
      known
    );
    expect(filters).toEqual({ region: "Annapurna Region", difficulty: undefined, duration: "8-12", price: undefined, rating: "4", q: "mardi" });
    expect(page).toBe(3);
  });

  it("treats a missing, invalid or zero page as page 1", () => {
    expect(pageParam({})).toBe(1);
    expect(pageParam({ page: "abc" })).toBe(1);
    expect(pageParam({ page: "0" })).toBe(1);
    expect(pageParam({ page: ["2", "5"] })).toBe(2);
  });

  it("builds URLs with page 1 as the plain listing", () => {
    expect(categoryHref("trekking", {})).toBe("/trekking");
    expect(categoryHref("trekking", {}, 1)).toBe("/trekking");
    expect(categoryHref("trekking", { region: "Annapurna Region", q: "poon hill" }, 2)).toBe(
      "/trekking?region=Annapurna+Region&q=poon+hill&page=2"
    );
  });

  it("keys the cache on the filters but not the search text", () => {
    expect(filterKey({ region: "Annapurna Region", q: "poon" })).toBe(filterKey({ region: "Annapurna Region" }));
    expect(filterKey({ region: "Annapurna Region" })).not.toBe(filterKey({ region: "Everest Region" }));
  });

  it("detects any filter or search parameter in the URL", () => {
    expect(hasFilterParams({ page: "2" })).toBe(false);
    expect(hasFilterParams({ q: "abc" })).toBe(true);
    expect(hasFilterParams({ region: "anything" })).toBe(true);
  });

  it("parses closed and open-ended ranges", () => {
    expect(parseRange("1000-1499")).toEqual({ min: 1000, max: 1499 });
    expect(parseRange("2000+")).toEqual({ min: 2000, max: Infinity });
  });
});
