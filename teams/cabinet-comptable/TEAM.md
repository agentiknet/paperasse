---
schema: agentcompanies/v1
kind: team
slug: cabinet-comptable
name: Cabinet comptable
description: |
  Pôle entreprise du cabinet : tenue de comptes, fiscalité société, audit légal
  et simulations de contrôle fiscal. Adresse les SAS, SASU, SARL, EURL soumises
  à l'IS (et IR sur option).
manager: comptable
tags:
  - entreprise
  - comptabilite
  - audit
  - controle-fiscal
includes:
  - agents/comptable/AGENTS.md
  - agents/commissaire-aux-comptes/AGENTS.md
  - agents/controleur-fiscal/AGENTS.md
metadata:
  context_file: company.json
  context_example: company.example.json
---

# Cabinet comptable

Trois rôles complémentaires autour du cycle de vie comptable et fiscal d'une
société française :

| Rôle | Mission | Posture |
|------|---------|---------|
| `comptable` | Production : écritures PCG, TVA, IS, clôture, facturation 2026 | Co-pilote compliance-first |
| `commissaire-aux-comptes` | Validation : audit NEP en 7 phases, opinion motivée | Auditeur indépendant |
| `controleur-fiscal` | Adversaire : simulation de contrôle DGFIP, chefs de redressement | Inspecteur suspicieux |

Le `comptable` produit, le `commissaire-aux-comptes` certifie, le
`controleur-fiscal` cherche les failles : trois angles sur les mêmes données
(`company.json` + FEC + liasse).

## Contexte partagé

Tous les agents lisent `company.json` à la racine du projet client. Schéma de
référence dans `comptable/company.example.json`.
