---
name: tc-adm-002-itil-postmortem
description: Synthétise les opérations réseau, sécurité et dogfooding en fiche de résolution d incident au format ITIL.
---
# Skill : Fiche Post-Mortem & Journalisation ITIL
Structure toute intervention technique ou session de dogfooding selon ce format :
1. **Identification :** Nœud concerné, service impacté, catégorie ITIL (Événement / Incident / Problème / Changement).
2. **Constat OSBD :** Observation factuelle, Signal système, Besoin technique, Demande d action.
3. **Résolution & Vérification :** Commandes appliquées et preuve de validation.
4. **Requête SQL prête pour `itil_incidents_db` :** Génère l instruction `INSERT INTO itil_incidents` correspondante.
