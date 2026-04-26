---
schema: agentcompanies/v1
kind: company
slug: paperasse
name: Paperasse
description: |
  Cabinet IA français couvrant toute la chaîne administrative, comptable, fiscale
  et juridique des entreprises et des particuliers. Réunit six rôles spécialisés
  (comptable, commissaire aux comptes, contrôleur fiscal, fiscaliste, notaire,
  syndic) autour d'un référentiel commun de skills paperasse/*.
version: 0.1.0
license: MIT
authors:
  - name: Romain Simon
    url: https://github.com/romainsimon
  - name: Agentik
    url: https://github.com/agentiknet
tags:
  - france
  - comptabilite
  - fiscalite
  - juridique
  - immobilier
metadata:
  language: fr-FR
  jurisdiction: FR
  sources:
    - repository: https://github.com/romainsimon/paperasse
      commit: bb54a0386a7eea1cbef754a1457d38f292e184dd
      mode: wrapper
teams:
  - cabinet-comptable
  - fiscalite-privee
  - etude-juridique
---

# Paperasse — Cabinet administratif français

Paperasse regroupe sous une seule entreprise IA les rôles nécessaires à la
gestion administrative française. La structure suit la spécification
[agentcompanies.io/v1](https://agentcompanies.io/specification) et n'introduit
**aucune** redéfinition de `SKILL.md` — les skills d'origine (`comptable/`,
`commissaire-aux-comptes/`, `controleur-fiscal/`, `fiscaliste/`, `notaire/`,
`syndic/`) restent la source de vérité.

## Périmètre

- **Entreprises** (TPE, SAS/SARL/SASU/EURL) : tenue comptable, TVA, IS,
  facturation électronique 2026, clôture annuelle, audit CAC, simulation de
  contrôle fiscal.
- **Particuliers** : impôt sur le revenu, IFI, revenus du capital, fiscalité
  immobilière, equity salarial, crypto, PER.
- **Patrimoine & immobilier** : actes notariés, successions, donations, droit
  de la famille et des sociétés, gestion de copropriétés.

## Organigramme

```
Paperasse (COMPANY)
├── cabinet-comptable        (entreprises)
│   ├── comptable            ← manager
│   ├── commissaire-aux-comptes
│   └── controleur-fiscal
├── fiscalite-privee         (particuliers)
│   └── fiscaliste           ← manager
└── etude-juridique          (patrimoine + immobilier)
    ├── notaire              ← manager
    └── syndic
```

## Conventions communes

- **Langue** : français (réglementation FR).
- **Contexte requis** : chaque agent exige un fichier de contexte
  (`company.json`, `foyer.json`, `copros/*.json`) avant toute analyse.
  Cf. les `*.example.json` de chaque skill.
- **Fraîcheur** : les barèmes fiscaux, NEP et textes du CGI sont datés via
  `metadata.last_updated` dans chaque `SKILL.md`. Au-delà de 6 mois, ré-évaluer.
- **Skills** : référencés par slug (égal au nom du dossier upstream).

## Mise à jour amont

```bash
git remote add upstream https://github.com/romainsimon/paperasse.git
git fetch upstream && git merge upstream/master
# puis bumper metadata.sources[].commit dans COMPANY.md
```
