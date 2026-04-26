---
schema: agentcompanies/v1
kind: project
slug: declaration-ir-2026
name: Déclaration IR 2026 (revenus 2026)
description: |
  Campagne déclarative IR pour un foyer fiscal : collecte des revenus 2026,
  optimisation (PER, déductions), simulation de l'IR, dépôt 2042 + annexes
  pendant la fenêtre avril-juin 2027.
tags:
  - ir
  - 2042
  - particuliers
  - campagne-annuelle
metadata:
  team: fiscalite-privee
  context_file: foyer.json
  schedule:
    timezone: Europe/Paris
    startsAt: 2027-04-10T09:00:00+02:00
    endsAt: 2027-06-08T23:59:59+02:00
  outputs:
    - ir/declaration-2042-2026.pdf
    - ir/note-optimisation-2026.md
  sources:
    - repository: https://github.com/romainsimon/paperasse
      commit: bb54a0386a7eea1cbef754a1457d38f292e184dd
      mode: wrapper
tasks:
  - collecte-revenus
  - optimisation-per
  - depot-2042
---

# Déclaration IR 2026

Campagne annuelle pour un foyer (`foyer.json`). Mobilise le `fiscaliste` sur
trois étapes : collecte → optimisation → dépôt.

## Pré-requis

- `foyer.json` validé (composition, situation matrimoniale, enfants à charge).
- Justificatifs centralisés (salaires, dividendes, fonciers, crypto, equity).

## Hors scope

- Succession ou donation reçue → renvoi `notaire`.
- IS / SASU détenue → renvoi `comptable`.

Référence : `fiscaliste/references/declaration-workflow.md`.
