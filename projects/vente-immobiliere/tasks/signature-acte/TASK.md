---
schema: agentcompanies/v1
kind: task
slug: signature-acte
name: Signature de l'acte authentique
description: |
  Préparer l'acte authentique de vente, organiser la signature (présentielle
  ou à distance), procéder au paiement (séquestre → vendeur), publier au
  Service de Publicité Foncière, remettre les clés.
assignee: notaire
project: vente-immobiliere
tags:
  - acte-authentique
  - signature
  - publication
schedule:
  timezone: Europe/Paris
  startsAt: 2027-04-01T09:00:00+02:00
  dueAt: 2027-04-15T18:00:00+02:00
metadata:
  dependsOn:
    - instruction-dossier
  outputs:
    - actes/acte-vente-{ref}.pdf
    - actes/attestation-propriete-{ref}.pdf
---

# Signature de l'acte authentique

## Étapes

1. Rédaction de l'acte définitif (reprise du compromis + actualisations).
2. Demande état hypothécaire 30 ans + main levée d'hypothèques s'il y a lieu.
3. Signature (en présence ou via comparution à distance / acte AAÉ).
4. Paiement : virement séquestre → vendeur après signature.
5. Publication au SPF (délai 1 mois).
6. Remise des clés + attestation de propriété à l'acquéreur.

## Sortie

- Acte authentique signé + tampon SPF.
- Attestation de propriété (l'expédition arrive ~3-6 mois plus tard).
- Décompte définitif des frais et restitution éventuelle de la provision.
