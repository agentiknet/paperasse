---
schema: agentcompanies/v1
kind: task
slug: tenue-ag
name: Tenue de l'assemblée générale
description: |
  Animer la séance : feuille de présence, vérification quorum / pouvoirs,
  vote des résolutions selon majorité, calcul des tantièmes en faveur /
  défaveur / abstention, gestion des passerelles entre majorités.
assignee: syndic
project: ag-annuelle-copro
tags:
  - assemblee-generale
  - vote
schedule:
  timezone: Europe/Paris
  startsAt: 2027-06-15T18:00:00+02:00
  dueAt: 2027-06-15T22:00:00+02:00
metadata:
  dependsOn:
    - preparation-convocation
  outputs:
    - ag/{copro}/feuille-presence-{YYYY}.pdf
    - ag/{copro}/notes-vote-{YYYY}.json
---

# Tenue de l'AG

## Déroulé

1. Émargement → feuille de présence.
2. Désignation président de séance + 2 scrutateurs + secrétaire (souvent
   le syndic).
3. Vérification quorum (art. 25-1 si majorité absolue non atteinte).
4. Vote résolution par résolution, dans l'ordre du jour.
5. Application des passerelles si majorité non atteinte (art. 25 → 24 sur
   2e lecture, art. 26 → impossible).
6. Décompte tantièmes pour / contre / abstention pour **chaque** résolution.

## Sortie

Feuille de présence signée + notes de vote détaillées (alimentent la tâche
`notification-pv`).
