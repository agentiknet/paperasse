---
# ─── identité (universal frontmatter) ────────────────────────────────────────
schema: agentcompanies/v1            # toujours v1
kind: project                        # déduit du nom de fichier mais explicite ici
slug: my-project                     # identifiant stable, kebab-case, unique
name: Nom lisible du projet
description: |
  Une à trois phrases. Décrit le but et le périmètre. Ce champ sert à la
  recherche / découverte par d'autres agents — soyez spécifique.
version: 0.1.0                       # optionnel
license: MIT                         # optionnel
tags:                                # optionnel — facette de classification
  - exemple
authors:                             # optionnel
  - name: ""

# ─── routage ─────────────────────────────────────────────────────────────────
metadata:
  team: cabinet-comptable            # équipe propriétaire (slug TEAM.md)
  context_file: company.json         # fichier de contexte client requis

  # ─── planning (extension : spec ne définit que startsAt + timezone) ────────
  schedule:
    timezone: Europe/Paris
    startsAt: 2027-01-01T09:00:00+01:00
    endsAt: 2027-12-31T18:00:00+01:00
    # recurrence: optionnel, RRULE (RFC 5545) pour les projets récurrents
    # recurrence: "FREQ=MONTHLY;BYMONTHDAY=24"

  # ─── livrables (extension) ─────────────────────────────────────────────────
  outputs:
    - chemin/vers/livrable.pdf

  # ─── références (provenance) ───────────────────────────────────────────────
  sources:
    - repository: https://github.com/romainsimon/paperasse
      commit: bb54a0386a7eea1cbef754a1457d38f292e184dd
      mode: wrapper

# ─── tâches (extension : spec ne définit pas le linking) ─────────────────────
tasks:                               # liste de slugs ; les fichiers vivent
  - task-one                         # dans tasks/<slug>/TASK.md
  - task-two
---

# Nom lisible du projet

Une intro markdown libre : objectif, contexte, contraintes, livrables.

## Étapes

1. **`task-one`** (`<agent-slug>`) — résumé.
2. **`task-two`** (`<agent-slug>`) — résumé.

## Notes

- Dépendances entre tâches : utiliser `metadata.dependsOn: [slugs]` dans chaque
  TASK.md.
- Pour un projet récurrent : `metadata.schedule.recurrence` (RRULE).
- Pour un projet ponctuel : pas besoin de `endsAt`, juste `startsAt` + `dueAt`
  par tâche.
