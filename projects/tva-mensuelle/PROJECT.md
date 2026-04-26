---
schema: agentcompanies/v1
kind: project
slug: tva-mensuelle
name: Déclaration TVA mensuelle (CA3)
description: |
  Cycle récurrent mensuel : production de la TVA collectée / déductible,
  contrôles de cohérence, dépôt CA3 sur impots.gouv.fr avant le 24 du mois
  suivant. Récurrent toute l'année tant que le régime du réel normal
  s'applique.
tags:
  - tva
  - ca3
  - mensuel
  - recurrent
metadata:
  team: cabinet-comptable
  context_file: company.json
  schedule:
    timezone: Europe/Paris
    startsAt: 2027-02-01T09:00:00+01:00
    recurrence: "FREQ=MONTHLY;BYMONTHDAY=15"
    dueRule: "FREQ=MONTHLY;BYMONTHDAY=24"
  outputs:
    - tva/ca3-{YYYY-MM}.pdf
  sources:
    - repository: https://github.com/romainsimon/paperasse
      commit: bb54a0386a7eea1cbef754a1457d38f292e184dd
      mode: wrapper
tasks:
  - declaration-ca3
---

# Déclaration TVA mensuelle (CA3)

Projet récurrent : ouvre une instance par mois civil (le 15), échéance fixe
le 24 du mois suivant l'opération.

## Pré-requis

- Régime TVA = réel normal (sinon : trimestriel CA3 ou réel simplifié CA12).
- Comptes 4456*, 4457* à jour dans le grand livre du mois.

## Sortie

Déclaration CA3 + paiement (télérèglement). Archivage du PDF dans
`tva/ca3-{YYYY-MM}.pdf`.

Référence : `comptable/references/tva.md`.
