import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AgendaSkeleton, SummarySkeleton } from "@/presentation/contacts/agenda-skeleton";

describe("squelette de l'agenda", () => {
  const html = renderToStaticMarkup(<AgendaSkeleton />);

  it("signale le chargement : aria-busy et texte pour lecteurs d'écran", () => {
    expect(html).toContain('aria-busy="true"');
    expect(html).toMatch(/<span class="sr-only">Chargement des contacts<\/span>/);
  });

  it("imite les 2 sections avec de fausses cartes animées", () => {
    expect(html.match(/<section/g)).toHaveLength(2);
    expect(html.match(/data-slot="skeleton-card"/g)?.length).toBeGreaterThanOrEqual(4);
    expect(html).toContain("animate-pulse");
    expect(html).toContain("motion-reduce:animate-none");
  });

  it("n'affiche plus l'ancien texte « Chargement des contacts… »", () => {
    expect(html).not.toContain("Chargement des contacts…");
  });

  it("le bandeau a une barre squelette accessible", () => {
    const bar = renderToStaticMarkup(<SummarySkeleton />);
    expect(bar).toContain('aria-busy="true"');
    expect(bar).toContain("Chargement des relances");
    expect(bar).toContain("animate-pulse");
  });
});
