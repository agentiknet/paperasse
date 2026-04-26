---
schema: agentcompanies/v1
kind: task
slug: instruction-dossier
name: Instruction du dossier (purges + financement)
description: |
  Purger les droits de préemption (commune, SAFER si rural, locataire si bail
  d'habitation), suivre la levée des conditions suspensives (offre de prêt),
  préparer le décompte des frais.
assignee: notaire
project: vente-immobiliere
tags:
  - preemption
  - financement
  - frais-notaire
schedule:
  timezone: Europe/Paris
  startsAt: 2027-02-01T09:00:00+01:00
  dueAt: 2027-03-31T18:00:00+02:00
metadata:
  dependsOn:
    - redaction-compromis
  outputs:
    - dossier/purge-preemption-{ref}.pdf
    - dossier/decompte-frais-{ref}.pdf
---

# Instruction du dossier

## Étapes

1. **Purge préemption** : envoi DIA mairie (délai 2 mois). SAFER si terrain
   agricole. Locataire si bien loué (loi 1989).
2. **Financement** : suivre offre de prêt acquéreur (délai légal 45 jours, +
   délai de réflexion 11 jours).
3. **Frais** : calculer DMTO + émoluments + débours + CSI selon barème en
   vigueur. Cf. `notaire/scripts/fetch_notaire_data.py` pour les taux à jour.
4. **Provision** : appeler la provision sur frais à l'acquéreur.

## Sortie

- Notification de purge (ou attestation de non-préemption).
- Offre de prêt acceptée.
- Décompte de frais détaillé.
