---
schema: agentcompanies/v1
kind: task
slug: preparation-fec
name: Préparation FEC et liasse 2065
description: |
  Clôturer les écritures de l'exercice 2026, lancer les contrôles de cohérence
  (TVA collectée vs déclarée, charges sociales, amortissements), générer le
  FEC conforme au format DGFIP et produire la liasse fiscale 2065.
assignee: comptable
project: cloture-2026
tags:
  - fec
  - liasse-fiscale
  - cloture
schedule:
  timezone: Europe/Paris
  startsAt: 2027-03-01T09:00:00+01:00
  dueAt: 2027-03-31T18:00:00+02:00
metadata:
  outputs:
    - fec/2026.txt
    - liasse/2065-2026.pdf
  references:
    - comptable/references/closing.md
    - comptable/references/cloture-workflow.md
---

# Préparation FEC et liasse 2065

Référentiel : `comptable/references/closing.md`.

## Étapes

1. Vérifier la complétude du grand livre 2026 (toutes pièces rapprochées).
2. Passer les écritures de cut-off (FNP, CCA, PCA, AAR).
3. Calculer et passer les amortissements + dépréciations.
4. Calculer l'IS et passer l'écriture.
5. Générer le FEC via `comptable/scripts/`.
6. Produire la liasse 2065 + annexes 2050-2059.

## Sortie

Documents listés dans `metadata.outputs`. Remettre au `commissaire-aux-comptes`
pour la tâche `audit-cac`.
