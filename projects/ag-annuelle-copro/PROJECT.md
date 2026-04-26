---
schema: agentcompanies/v1
kind: project
slug: ag-annuelle-copro
name: Assemblée générale annuelle de copropriété
description: |
  Cycle annuel de l'AG d'une copropriété : préparation des résolutions,
  convocation 21 jours avant, tenue de la séance, rédaction et notification
  du PV, mise en œuvre des décisions.
tags:
  - copropriete
  - assemblee-generale
  - annuel
metadata:
  team: etude-juridique
  context_file: copros/{copro-slug}.json
  schedule:
    timezone: Europe/Paris
    startsAt: 2027-04-01T09:00:00+02:00
    recurrence: "FREQ=YEARLY;BYMONTH=6;BYMONTHDAY=15"
  outputs:
    - ag/{copro}/convocation-{YYYY}.pdf
    - ag/{copro}/pv-{YYYY}.pdf
  sources:
    - repository: https://github.com/romainsimon/paperasse
      commit: bb54a0386a7eea1cbef754a1457d38f292e184dd
      mode: wrapper
tasks:
  - preparation-convocation
  - tenue-ag
  - notification-pv
---

# Assemblée générale annuelle

Récurrent annuel — l'AG doit se tenir dans les 6 mois de la clôture comptable
(art. 14-1 loi 1965). Toutes les copros du portefeuille en exécutent une
chaque année.

## Pré-requis

- `copros/{slug}.json` à jour (lots, copropriétaires, comptes, mandats).
- Comptes de l'exercice arrêtés (5 annexes — décret 2005).
- Devis pour résolutions travaux (art. 25 / 25-1 / 26).

## Cadence

Par défaut, l'AG est calée mi-juin (clôture 31/12 + 6 mois). Personnaliser
`schedule.recurrence` par copro si la date d'AG diffère.

Référence : `syndic/SKILL.md` + `syndic/references/`.
