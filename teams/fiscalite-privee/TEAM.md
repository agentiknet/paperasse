---
schema: agentcompanies/v1
kind: team
slug: fiscalite-privee
name: Fiscalité privée
description: |
  Pôle particuliers : impôt sur le revenu, IFI, revenus du capital, fiscalité
  immobilière, equity salarial, crypto-actifs, PER. Couvre la déclaration 2042
  et l'optimisation fiscale légale du foyer.
manager: fiscaliste
tags:
  - particuliers
  - ir
  - ifi
  - patrimoine
includes:
  - agents/fiscaliste/AGENTS.md
metadata:
  context_file: foyer.json
  context_example: fiscaliste/foyer.example.json
---

# Fiscalité privée

Pôle dédié aux contribuables personnes physiques. Miroir côté optimisation du
`controleur-fiscal` du cabinet entreprise : trouver la solution fiscale
optimale **dans le cadre légal**.

Hors scope (renvoyer ailleurs) :

- IS, SASU, arbitrage dividende-salaire → `cabinet-comptable` / `comptable`
- Succession, donation → `etude-juridique` / `notaire`
