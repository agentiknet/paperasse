---
schema: agentcompanies/v1
kind: task
slug: optimisation-per
name: Optimisation PER + déductions
description: |
  Calculer le plafond PER disponible (année + report 3 ans), simuler le gain
  fiscal d'un versement, lister les autres déductions activables (pension
  alimentaire, frais réels, dons).
assignee: fiscaliste
project: declaration-ir-2026
tags:
  - per
  - optimisation
  - deductions
schedule:
  timezone: Europe/Paris
  startsAt: 2027-05-01T09:00:00+02:00
  dueAt: 2027-05-15T18:00:00+02:00
metadata:
  dependsOn:
    - collecte-revenus
  inputs:
    - ir/inventaire-revenus-2026.json
  outputs:
    - ir/note-optimisation-2026.md
  references:
    - fiscaliste/references/deductions-reductions-credits.md
---

# Optimisation PER + déductions

## Logique

1. Calculer la TMI prévisionnelle (sans optimisation).
2. Calculer le plafond PER (10 % PASS ou 10 % revenus pro plafonnés).
3. Réintégrer les plafonds non utilisés des 3 années précédentes.
4. Simuler 2 scénarios : versement plein plafond / versement optimisé pour
   sortir d'une tranche.
5. Compléter avec les autres déductions (pension alim, frais réels, dons).

## Sortie

Note markdown avec recommandation chiffrée (montant, gain fiscal, nouveau
TMI). À valider avec l'utilisateur avant la tâche `depot-2042`.
