---
name: clamav-automated-scan
description: "Procédure d'installation, d'automatisation des scans nocturnes ClamAV et de consignation des résultats dans le registre ITIL."
role: "Security & Infrastructure Agent"
trigger: "Gestion de l'antivirus, scan périodique des fichiers, audit de conformité d'assurabilité AXA ou infection système."
status: "verified"
author: "tiana"
date: "2026-11-05"
---

## Contexte & Objectifs
Assurer la protection antivirale continue des hôtes Ubuntu du cluster (Megatrend, Zenbook), planifier des scans nocturnes automatisés et tenir à jour le registre d'incidents ITIL (`itil_incidents_db`) pour répondre aux prérequis de sécurité des contrats d'assurance cyber.

## Prérequis & Configuration
- **Machine** : Megatrend (Ubuntu 24.04 LTS / IP 192.168.30.102)
- **Privilèges** : `sudo` / `root`
- **Moteur antivirus** : ClamAV `1.5.4` ou supérieur
- **Services systemd** : `clamav-daemon.service`, `clamav-freshclam.service`
- **Registre ITIL** : Base de données PostgreSQL `itil_incidents_db`

## Protocole d'Exécution

### 1. Installation & Validation des Services
