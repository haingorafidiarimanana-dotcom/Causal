---
name: tc-vis-001-orchestration-skills-tasks-piliers
description: Formalise la règle d'architecture multi-agents (Skill unitaire -> Task / Workflow BDD PostgreSQL 16 -> Pilier David Maister) et fournit le protocole en 6 étapes pour transformer un savoir-faire de coaching ou d'audit en processus exécutable connecté à VoiceInsight.
---

# Architecture Multi-Agents : Skill -> Task BDD -> Pilier Maister

## Principe Architectural
* **Un Skill unitaire (`SKILL.md`)** = Une compétence cognitive spécialisée (ex: un pilier Maister, un diagnostic OSBD, une rédaction).
* **Une Task / Workflow BDD** = L'enchaînement déterministe d'appels API, de requêtes PostgreSQL 16 (`voiceinsight_pub` / `voiceinsight_sub`) et de validations de seuils d'anonymat.
* **Un Pilier David Maister** = L'axe stratégique qui agrège les scores et oriente les recommandations de Chat Tiana.

## Raccourci d'Industrialisation en 6 Étapes
1. **Définition du Skill** : Rédiger le `SKILL.md` avec entrées, règles OSBD et critères de qualité.
2. **Schéma SQL PostgreSQL 16** : Vérifier ou créer les tables/vues (`audit_questions`, `audit_responses`, `coaching_sessions`) sur `voiceinsight_local` / `voiceinsight_pub`.
3. **Cartographie Pilier** : Associer chaque question et chaque prompt de coaching à son `pillar_id` (1 à 9).
4. **Quality Gate (Contrôle d'anonymat & complaisance)** : Vérifier le seuil minimum de répondants et filtrer les marqueurs de complaisance.
5. **Test à blanc (Dry-Run)** : Exécuter le flux sur un jeu de données anonymisé avant mise en production.
6. **Synchronisation Cluster** : Commit Git sur `causal-consulting` et vérification de la parité Megatrend (`192.168.30.102`) <-> Zenbook (`192.168.30.103`).
