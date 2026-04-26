---
schema: agentcompanies/v1
kind: task
slug: simulation-controle
name: Simulation de contrôle fiscal pré-dépôt
description: |
  Passage adversarial sur la liasse 2026 avant dépôt définitif. Simuler un
  contrôle DGFIP sur 8 axes, identifier les chefs de redressement potentiels
  avec montants, base légale et niveau de risque.
assignee: controleur-fiscal
project: cloture-2026
tags:
  - controle-fiscal
  - risque
  - pre-depot
schedule:
  timezone: Europe/Paris
  startsAt: 2027-04-22T09:00:00+02:00
  dueAt: 2027-04-30T18:00:00+02:00
metadata:
  dependsOn:
    - audit-cac
  inputs:
    - fec/2026.txt
    - liasse/2065-2026.pdf
    - audit/rapport-cac-2026.pdf
  outputs:
    - controle/note-risque-fiscal-2026.md
  references:
    - controleur-fiscal/references/textes-fiscaux.md
    - controleur-fiscal/references/penalites-bareme.md
---

# Simulation de contrôle fiscal pré-dépôt

Posture : inspecteur DGFIP en vérification de comptabilité. Ne **rien** laisser
passer.

## Axes de vérification

1. Régularité du FEC (forme + fond).
2. Charges déductibles (justificatifs, intérêt social).
3. Amortissements et provisions.
4. TVA collectée / déductible.
5. Compte courant d'associé.
6. IS (assiette, taux, crédits d'impôt).
7. Liasse fiscale (cohérence, retraitements).
8. Opérations à risque (parties liées, abandons, prêts).

## Sortie

Note interne listant les **chefs de redressement potentiels** avec :
- Base légale (CGI / BOFiP).
- Montant en jeu.
- Niveau de risque (faible / moyen / élevé).
- Recommandation : corriger / documenter / accepter le risque.
