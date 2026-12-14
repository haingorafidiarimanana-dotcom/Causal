---
name: migrate-openclaw-bigmacpro
description: Déploie et clone l architecture souveraine OpenClaw + Vity + Dave depuis Megatrend (.102) vers Bigmacpro (.100, macOS 15.7.7, 32 Go RAM) en intégrant le retour d expérience ITIL.
---
# Skill : Migration & Déploiement Souverain vers Bigmacpro (192.168.30.100)

## 1. Prérequis & Retour d Expérience Megatrend (Leçons ITIL)
- **Écriture de fichiers :** Utiliser Node.js (`fs.writeFileSync`) pour éviter tout blocage `rbash` sur les redirections `>`.
- **Budget mémoire & contexte :** Sur macOS (Bigmacpro, 32 Go RAM), utiliser `ollama/qwen2.5:7b` (ou `qwen2.5:14b-instruct`) avec `contextWindow: 4096` et limiter `agents.entries.vity.skills` aux 2-3 skills actifs pour éviter tout `Context overflow`.
- **Outils OpenClaw :** Laisser `tools: { profile: "minimal" }` sans `deny: ["*"]` (qui casse `Tool Search` en v2026.11.5).
- **Interface :** Privilégier le CLI (`openclaw agent --agent vity ...`) au navigateur pour économiser la RAM et éviter les boucles de jeton.
- **Gestionnaire de service :** Sur macOS Bigmacpro, utiliser `launchd` (`~/Library/LaunchAgents/`) à la place de `systemd`.

## 2. Étapes de Déploiement sur Bigmacpro (.100)
1. Cloner ou synchroniser `~/voiceinsight-prompts` depuis GitHub / Megatrend (`192.168.30.102`).
2. Installer/vérifier Ollama local (`127.0.0.1:11434`) et charger `qwen2.5:7b` (ou `qwen2.5:14b-instruct`).
3. Créer `~/.openclaw/workspace-vity/skills/` et copier uniquement les dossiers `SKILL.md` nécessaires depuis `~/voiceinsight-prompts/skills/`.
4. Générer un jeton dédié (`crypto.randomBytes(32).toString("hex")`) isolé en `chmod 600` (sans jamais l afficher dans le terminal).
5. Configurer Dave dans `~/.continue/config.yaml` pointant sur `http://127.0.0.1:11434` et relier PostgreSQL vers `192.168.30.102:5432` (`itil_incidents_db`).
6. Valider en CLI et journaliser le score NPS dans `dogfooding_nps_logs`.
