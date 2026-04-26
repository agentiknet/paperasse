---
schema: agentcompanies/v1
kind: task
slug: redaction-compromis
name: Rédaction du compromis de vente
description: |
  Rédiger le compromis (ou promesse synallagmatique) avec mentions
  obligatoires, conditions suspensives, dépôt de garantie et délai de
  rétractation 10 jours (loi SRU).
assignee: notaire
project: vente-immobiliere
tags:
  - compromis
  - redaction
schedule:
  timezone: Europe/Paris
  startsAt: 2027-01-15T09:00:00+01:00
  dueAt: 2027-01-31T18:00:00+01:00
metadata:
  inputs:
    - dossier.json
  outputs:
    - actes/compromis-{ref}.pdf
---

# Rédaction du compromis

## Mentions obligatoires

- Identité complète des parties + état civil + régime matrimonial.
- Désignation du bien (cadastre, surface Carrez si copro, lots).
- Origine de propriété (titre antérieur).
- Prix + modalités de paiement + dépôt de garantie (5–10 %).
- Conditions suspensives (financement, urbanisme, purge préemption).
- Diagnostics annexés (DPE, amiante, plomb, ERP, gaz, élec, termites…).
- Délai de rétractation 10 jours (loi SRU).
- Date butoir de réitération.

## Sortie

Compromis PDF prêt à signer + bordereau des annexes diagnostiques.
