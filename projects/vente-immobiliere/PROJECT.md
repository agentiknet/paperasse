---
schema: agentcompanies/v1
kind: project
slug: vente-immobiliere
name: Vente immobilière (compromis → acte)
description: |
  Modèle de transaction immobilière classique : préparation du compromis,
  collecte des diagnostics et pièces, instruction du dossier (purge des
  préemptions, financement), signature de l'acte authentique.
tags:
  - immobilier
  - vente
  - acte-authentique
metadata:
  team: etude-juridique
  context_file: dossier.json
  schedule:
    timezone: Europe/Paris
    startsAt: 2027-01-15T09:00:00+01:00
    endsAt: 2027-04-15T18:00:00+02:00
  outputs:
    - actes/compromis-{ref}.pdf
    - actes/acte-vente-{ref}.pdf
  sources:
    - repository: https://github.com/romainsimon/paperasse
      commit: bb54a0386a7eea1cbef754a1457d38f292e184dd
      mode: wrapper
tasks:
  - redaction-compromis
  - instruction-dossier
  - signature-acte
---

# Vente immobilière

Cycle type ~3 mois entre compromis et acte authentique. Les délais légaux
(rétractation 10 jours, purge SRU 2 mois, conditions suspensives) cadencent
le projet.

## Pré-requis

- `dossier.json` : parties, bien (adresse, nature, surface, prix), diagnostics
  reçus, financement annoncé.
- Titre de propriété du vendeur (origine de propriété sur 30 ans).

## Sortie

Compromis + acte authentique signés et publiés au SPF. Frais de notaire
calculés et appelés.

Référence : `notaire/SKILL.md`.
