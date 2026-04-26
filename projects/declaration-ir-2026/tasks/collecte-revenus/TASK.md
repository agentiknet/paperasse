---
schema: agentcompanies/v1
kind: task
slug: collecte-revenus
name: Collecte et qualification des revenus 2026
description: |
  Inventorier tous les flux 2026 du foyer, les qualifier par catégorie 2042
  (TS, BIC, BNC, RCM, RF, PV, equity, crypto), vérifier les montants
  pré-remplis vs justificatifs.
assignee: fiscaliste
project: declaration-ir-2026
tags:
  - collecte
  - qualification
schedule:
  timezone: Europe/Paris
  startsAt: 2027-04-10T09:00:00+02:00
  dueAt: 2027-04-30T18:00:00+02:00
metadata:
  inputs:
    - foyer.json
    - justificatifs/*
  outputs:
    - ir/inventaire-revenus-2026.json
  references:
    - fiscaliste/references/ir-mecanisme.md
---

# Collecte et qualification des revenus 2026

## Sources à parcourir

- Salaires & assimilés (1AJ–1DJ).
- Revenus indépendants (BIC/BNC/BA, déclarations 2031/2035/2042-C-PRO).
- Revenus de capitaux mobiliers (2777, 2561, IFU).
- Revenus fonciers (micro / réel, 2044, 2072 si SCI).
- Plus-values mobilières & crypto (2074, 2086).
- Equity salariale (RSU/BSPCE/SO — fiches 2074-NR, 2074-IMP).
- Pensions, rentes, allocations.

## Sortie

Inventaire JSON normalisé (catégorie, montant, source, justificatif).
