---
schema: agentcompanies/v1
kind: project
slug: cloture-2026
name: Clôture annuelle 2026
description: |
  Cycle complet de clôture d'un exercice 2026 : production comptable, audit
  légal, simulation de contrôle fiscal. Démarre 1er mars 2027 (J+60 fin
  d'exercice), s'achève au dépôt de la liasse (J+105) et de l'opinion CAC.
version: 0.1.0
tags:
  - cloture
  - exercice-2026
  - cycle-annuel
metadata:
  fiscal_year: 2026
  team: cabinet-comptable
  context_file: company.json
  schedule:
    timezone: Europe/Paris
    startsAt: 2027-03-01T09:00:00+01:00
    endsAt: 2027-04-30T18:00:00+02:00
tasks:
  - preparation-fec
  - audit-cac
  - simulation-controle
---

# Clôture annuelle 2026

Pipeline en trois temps mobilisant l'ensemble du `cabinet-comptable` :

1. **`preparation-fec`** (`comptable`) — clôture des écritures, contrôles de
   cohérence, génération du FEC et de la liasse 2065.
2. **`audit-cac`** (`commissaire-aux-comptes`) — audit NEP en 7 phases sur les
   livrables de l'étape 1, opinion motivée.
3. **`simulation-controle`** (`controleur-fiscal`) — passage adversarial avant
   dépôt, identification des chefs de redressement potentiels.

Chaque tâche dépend de la précédente : voir `dependsOn` dans les TASK.md.

## Livrables attendus

- FEC 2026 (`comptable`)
- Liasse fiscale 2065 + annexes (`comptable`)
- Rapport d'audit NEP avec opinion (`commissaire-aux-comptes`)
- Note d'exposition au risque fiscal (`controleur-fiscal`)
