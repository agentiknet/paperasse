---
schema: agentcompanies/v1
kind: task
slug: notification-pv
name: Rédaction et notification du PV
description: |
  Rédiger le PV dans la huitaine, le notifier par LRAR aux opposants et
  défaillants (point de départ du délai de contestation 2 mois), aux autres
  par tout moyen, déclencher l'exécution des décisions votées.
assignee: syndic
project: ag-annuelle-copro
tags:
  - pv
  - notification
schedule:
  timezone: Europe/Paris
  startsAt: 2027-06-16T09:00:00+02:00
  dueAt: 2027-06-23T18:00:00+02:00
metadata:
  dependsOn:
    - tenue-ag
  outputs:
    - ag/{copro}/pv-{YYYY}.pdf
    - ag/{copro}/notifications-{YYYY}.csv
---

# Rédaction et notification du PV

## Contenu

- Identité de la copro + date / lieu / heures début et fin.
- Liste des présents, représentés, défaillants (avec tantièmes).
- Pour chaque résolution : texte voté, majorité requise, résultat tantièmes
  pour / contre / abstention, **mention nominative des opposants et
  défaillants** (essentiel pour le délai de contestation).

## Notification

- **LRAR aux opposants et défaillants** : déclenche le délai de contestation
  de 2 mois (art. 42).
- Tout moyen aux autres copropriétaires.

## Aval

Démarrer immédiatement les décisions exécutoires (mise en concurrence
travaux, appels de fonds spéciaux, mandats).
