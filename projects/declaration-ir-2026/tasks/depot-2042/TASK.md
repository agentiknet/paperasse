---
schema: agentcompanies/v1
kind: task
slug: depot-2042
name: Dépôt 2042 + annexes
description: |
  Remplir la déclaration 2042 et les annexes pertinentes (2042-C, 2042-RICI,
  2044, 2074, 2086, 3916), vérifier le calcul vs simulation, déposer en ligne
  avant la date limite de la zone.
assignee: fiscaliste
project: declaration-ir-2026
tags:
  - 2042
  - depot
schedule:
  timezone: Europe/Paris
  startsAt: 2027-05-16T09:00:00+02:00
  dueAt: 2027-06-08T23:59:59+02:00
metadata:
  dependsOn:
    - optimisation-per
  inputs:
    - ir/inventaire-revenus-2026.json
    - ir/note-optimisation-2026.md
  outputs:
    - ir/declaration-2042-2026.pdf
  references:
    - fiscaliste/references/declaration-workflow.md
---

# Dépôt 2042 + annexes

## Annexes à activer selon le profil

| Profil | Annexes |
|--------|---------|
| Salarié + RCM | 2042 + 2042-C |
| Crypto | 2086 + 3916 (comptes étrangers) |
| Foncier (réel) | 2044 |
| LMNP | 2042-C-PRO + 2031 |
| Plus-values mobilières | 2074 (+ 2074-IMP si BSPCE/SO) |
| Réductions/crédits | 2042-RICI |

## Contrôles avant dépôt

- IR calculé == simulation (écart < 1 €).
- PAS recalculé pour 2027.
- Tous comptes étrangers déclarés (3916 — pénalité 1 500 € / compte).

## Sortie

PDF de la déclaration + accusé de réception. Stocker sous `ir/`.
