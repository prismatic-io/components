import type { Element } from "@prismatic-io/spectral";

export const disambiguateElements = (elements: Element[]): Element[] => {
  const occurrences = new Map<string, number>();
  for (const { label } of elements) {
    occurrences.set(label, (occurrences.get(label) ?? 0) + 1);
  }

  return elements.map((element) =>
    (occurrences.get(element.label) ?? 0) > 1
      ? { ...element, label: `${element.label} (${element.key})` }
      : element,
  );
};

export const byLabel = (a: Element, b: Element): number =>
  a.label.localeCompare(b.label, undefined, { sensitivity: "base" });

export const byName = (a: { name?: string | null }, b: { name?: string | null }): number =>
  (a.name ?? "") < (b.name ?? "") ? -1 : 1;
