---
schema: agentcompanies/v1
kind: task
slug: declaration-ca3
name: Déclaration CA3 du mois
description: |
  Calculer la TVA collectée et la TVA déductible du mois écoulé, contrôler
  vs grand livre, remplir et déposer la CA3.
assignee: comptable
project: tva-mensuelle
tags:
  - tva
  - ca3
schedule:
  timezone: Europe/Paris
  recurrence: "FREQ=MONTHLY;BYMONTHDAY=15"
  dueRule: "FREQ=MONTHLY;BYMONTHDAY=24"
metadata:
  inputs:
    - grand-livre/{YYYY-MM}.csv
  outputs:
    - tva/ca3-{YYYY-MM}.pdf
    - tva/justificatif-paiement-{YYYY-MM}.pdf
  references:
    - comptable/references/tva.md
---

# Déclaration CA3 du mois

## Étapes

1. Extraire le grand livre du mois (comptes 7* et 6* + 4456*/4457*).
2. Calculer TVA collectée par taux (20 / 10 / 5,5 / 2,1 / 0).
3. Calculer TVA déductible (biens / services / immo).
4. Contrôler vs solde des comptes 4456 / 4457 du grand livre.
5. Remplir CA3 (lignes A1, A2, A3, A4 puis 08, 09, 19).
6. Déposer + télérégler avant le 24.

## Sortie

CA3 PDF + justificatif de paiement archivés. Si crédit de TVA > 760 €,
proposer demande de remboursement (formulaire 3519).
