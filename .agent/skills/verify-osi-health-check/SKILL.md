---
name: verify-osi-health-check
description: Audit et contrôle de santé automatisé du cluster Linux par couche OSI (Layer 1 à Layer 7).
---
# Skill : Audit de Santé par Couche OSI (Cluster Causal Consulting)
Applique systématiquement cette grille de contrôle de bas en haut (L1 -> L7) sur le nœud cible (Megatrend .102, Zenbook .103) :
- **L1-L2 (Physique / Liaison) :** État interface réseau (`ip -br link`), absence d erreurs de trame, MTU.
- **L3 (Réseau) :** Adressage statique `192.168.30.0/23`, passerelle Omada `192.168.30.1`, désactivation IPv6 (`net.ipv6.conf.all.disable_ipv6=1`).
- **L4 (Transport) :** Pare-feu UFW actif, ports ouverts strictement limités (`2244` SSH, `5432` PostgreSQL interne, `11434` Ollama local, `18789` OpenClaw loopback), port `53` stub fermé.
- **L5-L6 (Session / Présentation) :** Isolation TLS/secrets (`secrets.conf` en chmod 600), statut Secure Boot / MOK.
- **L7 (Application) :** Santé `openclaw-gateway.service`, `ollama`, `postgresql@16` (bases `voiceinsight` et `itil_incidents_db`), et statut ClamAV.
Restitue toujours le résultat sous forme de tableau synthétique OSI + statut OK/ALERTE.
