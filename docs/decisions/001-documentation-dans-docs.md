# ADR 001 — Regrouper toute la documentation dans docs/

- Status: accepted
- Date: 2026-12-02
- Scope: framing

## Context
Les plans de lots étaient dans `doc/plan/`. Le skill `decision-context`, ajouté au projet,
range les décisions d'architecture (ADR) dans `docs/decisions/`. Garder les deux noms aurait
créé deux dossiers de documentation (`doc/` et `docs/`), source de confusion pour
l'équipe comme pour Claude.

## Decision
Toute la documentation du projet vit dans `docs/` :
- `docs/plan/plan-lot-N.md` : le plan de chaque lot (skill `lot`) ;
- `docs/decisions/NNN-<slug>.md` : les ADR, format MADR (skill `decision-context`).
Les plans existants ont été déplacés avec `git mv` (historique conservé), et les
références mises à jour dans `CLAUDE.md` et le skill `lot`.

## Considered options
- Garder `doc/` et adapter le skill pour écrire dans `doc/decisions/` — rejected because
  le skill suit la convention `docs/decisions/` (Zero to Prod), et `docs/` est le nom
  le plus courant pour la documentation d'un repo.
- Garder `doc/` pour les plans et `docs/` pour les ADR — rejected because deux dossiers
  de documentation obligent à se demander à chaque fois où ranger un document.

## Consequences
- En bien : un seul endroit pour toute la documentation, référencé dans `CLAUDE.md`.
  Le skill `lot` lit les ADR avant de recommander un choix.
- En moins bien : les liens externes vers `doc/plan/...` (dans d'anciennes PR GitHub,
  par exemple) ne mènent plus au fichier. Les anciens commits restent consultables.
