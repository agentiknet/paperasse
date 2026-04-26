---
schema: agentcompanies/v1
kind: team
slug: etude-juridique
name: Étude juridique & immobilier
description: |
  Pôle patrimoine et immobilier : droit immobilier, successions, donations,
  droit de la famille, droit des sociétés et gestion de copropriétés. Réunit
  l'étude notariale et la gestion de syndic sous une même équipe.
manager: notaire
tags:
  - juridique
  - immobilier
  - successions
  - copropriete
includes:
  - agents/notaire/AGENTS.md
  - agents/syndic/AGENTS.md
metadata:
  context_files:
    - notaire: dossier.json
    - syndic: copros/*.json
---

# Étude juridique & immobilier

Deux rôles autour de l'immobilier au sens large :

| Rôle | Champ |
|------|-------|
| `notaire` | Actes, frais, plus-value immobilière, successions, donations, SCI, contrats de mariage, PACS |
| `syndic` | Administration de copropriétés (loi 1965, ALUR, ELAN), AG, charges, fonds de travaux, recouvrement |

Le `notaire` est mobilisé pour les actes ponctuels et le conseil patrimonial ;
le `syndic` opère un **portfolio** de copropriétés en continu.
