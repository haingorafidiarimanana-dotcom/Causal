---
name: log-dogfooding-nps
description: Enregistre le score NPS (0-10) et le bilan OSBD d une session de dogfooding dans PostgreSQL (itil_incidents_db) selon les 9 piliers de David Maister.
---
# Skill : Journalisation Dogfooding & Calcul NPS (Causal Consulting)
Lorsque l utilisateur donne une note NPS (0 à 10) ou demande de clôturer une session de dogfooding :
1. **Synthetise le bilan OSBD :** Observation factuelle, Signal système, Besoin couvert, Demande/clôture.
2. **Identifie le pilier de David Maister** concerné (ex. High Standards, Task Design, Coaching, Empowerment).
3. **Génère la commande SQL prête à exécuter** sur Megatrend (`192.168.30.102`) :
```bash
psql -h 192.168.30.102 -U tiana -d itil_incidents_db -c "INSERT INTO dogfooding_nps_logs (node_name, agent_involved, task_topic, maister_pillar, osbd_summary, nps_score, resolution_status) VALUES ('Megatrend', 'vity', '<sujet_tache>', '<pilier_maister>', '<bilan_osbd>', <note_0_10>, 'RESOLVED'); SELECT * FROM v_dogfooding_nps_summary;"
```
4. **Interprète le score :** 9-10 = Promoteur (workflow prêt pour VoiceInsight), 7-8 = Passif (optimisation mineure), 0-6 = Détracteur (ouvre un ticket correctif PDCA).
