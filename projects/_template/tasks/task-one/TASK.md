---
# ─── identité ────────────────────────────────────────────────────────────────
schema: agentcompanies/v1
kind: task
slug: task-one                       # unique au sein du projet
name: Nom lisible de la tâche
description: |
  Une à trois phrases. Décrit l'action attendue et le résultat.

# ─── routage ─────────────────────────────────────────────────────────────────
assignee: comptable                  # slug d'un AGENTS.md
project: my-project                  # slug du PROJECT.md parent
tags:
  - exemple

# ─── planning ────────────────────────────────────────────────────────────────
schedule:
  timezone: Europe/Paris
  startsAt: 2027-01-15T09:00:00+01:00
  dueAt: 2027-01-31T18:00:00+01:00   # extension : échéance

# ─── orchestration (extension) ───────────────────────────────────────────────
metadata:
  dependsOn: []                      # liste de slugs de tâches préalables
  inputs:                            # fichiers/artefacts attendus en entrée
    - chemin/vers/input.json
  outputs:                           # fichiers/artefacts produits
    - chemin/vers/output.pdf
  references:                        # docs à charger pour exécuter la tâche
    - <skill>/references/<doc>.md
---

# Nom lisible de la tâche

Description longue : étapes, contrôles, critères de qualité.

## Étapes

1. Étape 1.
2. Étape 2.

## Sortie

Description du livrable attendu et destinataire (autre agent / utilisateur).
