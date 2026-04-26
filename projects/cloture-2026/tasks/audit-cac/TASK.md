---
schema: agentcompanies/v1
kind: task
slug: audit-cac
name: Audit légal NEP de l'exercice 2026
description: |
  Conduire l'audit en 7 phases sur les livrables de la tâche preparation-fec :
  prise de connaissance, contrôle FEC, vérification bilan/CR/balance, liasse
  fiscale, contrôles transversaux. Émettre une opinion motivée.
assignee: commissaire-aux-comptes
project: cloture-2026
tags:
  - audit
  - nep
  - opinion
schedule:
  timezone: Europe/Paris
  startsAt: 2027-04-01T09:00:00+02:00
  dueAt: 2027-04-21T18:00:00+02:00
metadata:
  dependsOn:
    - preparation-fec
  inputs:
    - fec/2026.txt
    - liasse/2065-2026.pdf
  outputs:
    - audit/rapport-cac-2026.pdf
  references:
    - commissaire-aux-comptes/references/normes-nep.md
    - commissaire-aux-comptes/references/procedures-detaillees.md
---

# Audit légal NEP de l'exercice 2026

Démarrer **après** la livraison du FEC + liasse par `comptable`.

## Phases NEP

1. Prise de connaissance générale.
2. Contrôle du FEC (séquencement, équilibre, codification).
3. Vérification du bilan (immobilisations, stocks, créances, trésorerie, dettes).
4. Vérification du compte de résultat (chiffre d'affaires, charges, marges).
5. Vérification de la balance et des soldes intermédiaires.
6. Contrôle de la liasse fiscale (cohérence comptable ↔ fiscale).
7. Contrôles transversaux (parties liées, événements postérieurs, continuité).

## Sortie

Rapport CAC avec opinion : sans réserve / avec réserve / défavorable / refus.
