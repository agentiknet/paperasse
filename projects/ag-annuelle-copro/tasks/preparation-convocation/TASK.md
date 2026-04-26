---
schema: agentcompanies/v1
kind: task
slug: preparation-convocation
name: Préparation et envoi de la convocation
description: |
  Construire l'ordre du jour avec les résolutions classées par majorité (24,
  25, 25-1, 26), assembler les annexes (5 annexes comptables, devis, projets
  de contrats), envoyer la convocation 21 jours avant l'AG par LRAR ou voie
  électronique avec accord exprès.
assignee: syndic
project: ag-annuelle-copro
tags:
  - convocation
  - ordre-du-jour
schedule:
  timezone: Europe/Paris
  startsAt: 2027-05-15T09:00:00+02:00
  dueAt: 2027-05-25T18:00:00+02:00
metadata:
  outputs:
    - ag/{copro}/convocation-{YYYY}.pdf
    - ag/{copro}/annexes-{YYYY}.zip
---

# Préparation et envoi de la convocation

## Contenu obligatoire

- Date, heure, lieu (présentiel + visio si prévu au règlement).
- Ordre du jour avec **chaque résolution numérotée et qualifiée par majorité**.
- 5 annexes comptables (état financier, charges, fonds de travaux, etc.).
- Devis et projets de contrats pour les travaux à voter.
- Formulaire de pouvoir + bulletin de vote par correspondance.

## Délai

LRAR ou notification électronique **21 jours francs avant la date d'AG**.

## Sortie

Convocation PDF + ZIP des annexes envoyés à tous les copropriétaires.
Conserver l'AR pour preuve.
