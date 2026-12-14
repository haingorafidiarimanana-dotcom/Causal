---
name: uefi-securing-megatrend
description: "Procédure d'audit et de sécurisation UEFI Secure Boot, clé MOK personnalisée et signature DKMS sous Ubuntu 24.04."
role: "Security & Infrastructure Agent"
trigger: "Problème de Secure Boot, signature de module noyau (Nvidia), Kernel Lockdown ou configuration MOK sur le cluster."
status: "verified"
author: "tiana"
date: "2026-11-03"
---

## Contexte & Objectifs
Garantir l'intégrité du démarrage (Secure Boot + Kernel Lockdown) sur la machine Megatrend tout en permettant le chargement automatique des modules noyau propriétaires (ex: Nvidia) via une clé MOK personnalisée gérée par DKMS.

## Prérequis & Configuration
- **Machine** : Megatrend (Ubuntu 24.04 LTS)
- **Privilèges** : `sudo` / `root`
- **Emplacement des clés MOK** : `/root/mok-keys/` (`MOK.priv`, `MOK.der`)
- **Dépôt des paquets** : `linux-firmware` et `intel-microcode` installés

## Protocole d'Exécution

### 1. Activer Secure Boot & Kernel Lockdown
- Dans le BIOS UEFI : Réinitialiser les clés d'usine (`Restore Factory Keys`) et passer Secure Boot sur `Enabled` (Standard Mode).
- Vérifier sous Linux :
  ```bash
  mokutil --sb-state
  # Doit afficher: SecureBoot enabled
1.Ouvrir le fichier de Skill dans nano :1 min.Exécutez cette commande dans votre terminal :Bashnano ~/voiceinsight-prompts/skills/candidate_skills/uefi_securing_megatrend.md
Verification : L'éditeur nano s'ouvre avec le modèle par défaut.2.Remplacer le contenu par la version finale :2 min.Effacez le contenu temporaire et collez directement ce bloc de documentation validé :Markdown---
name: "user:uefi_securing_megatrend"
description: "Procédure d'audit et de sécurisation UEFI Secure Boot, clé MOK personnalisée et signature DKMS sous Ubuntu 24.04."
role: "Security & Infrastructure Agent"
trigger: "Problème de Secure Boot, signature de module noyau (Nvidia), Kernel Lockdown ou configuration MOK sur le cluster."
status: "verified"
author: "tiana"
date: "2026-11-03"
---

## Contexte & Objectifs
Garantir l'intégrité du démarrage (Secure Boot + Kernel Lockdown) sur la machine Megatrend tout en permettant le chargement automatique des modules noyau propriétaires (ex: Nvidia) via une clé MOK personnalisée gérée par DKMS.

## Prérequis & Configuration
- **Machine** : Megatrend (Ubuntu 24.04 LTS)
- **Privilèges** : `sudo` / `root`
- **Emplacement des clés MOK** : `/root/mok-keys/` (`MOK.priv`, `MOK.der`)
- **Dépôt des paquets** : `linux-firmware` et `intel-microcode` installés

## Protocole d'Exécution

### 1. Activer Secure Boot & Kernel Lockdown
- Dans le BIOS UEFI : Réinitialiser les clés d'usine (`Restore Factory Keys`) et passer Secure Boot sur `Enabled` (Standard Mode).
- Vérifier sous Linux :
bashmokutil --sb-stateDoit afficher: SecureBoot enabled
### 2. Générer et enregistrer la clé MOK
bashsudo mkdir -p /root/mok-keyssudo openssl req -new -x509 -newkey rsa:4096 -nodes -keyout /root/mok-keys/MOK.priv -outform DER -out /root/mok-keys/MOK.der -days 3650 -subj "/CN=Megatrend Cluster Custom MOK/"sudo mokutil --import /root/mok-keys/MOK.der*Redémarrer la machine (`sudo reboot`) et valider l'écran bleu Shim (Enroll MOK).*

### 3. Configurer DKMS pour la signature automatique
Éditer `/etc/dkms/framework.conf` et ajouter :
inimok_signing_key="/root/mok-keys/MOK.priv"mok_certificate="/root/mok-keys/MOK.der"sign_tool="/usr/src/linux-headers-$kernelver/scripts/sign-file"
### 4. Vérification du succès
bashVérifier la présence de la clé MOK dans le noyaumokutil --list-enrolled | grep "Megatrend"Vérifier la signature du module Nvidiamodinfo /lib/modules/$(uname -r)/updates/dkms/nvidia.ko* | grep signerDoit afficher: Megatrend Secure Boot Module Signature key
## Modes d'Échec & Récupération
- **`mokutil --list-new` est vide** : Le certificat a déjà été intégré lors du boot Shim ou l'import a échoué. Vérifier avec `mokutil --list-enrolled`.
- **`linux-firmware` ignoré lors de l'apt update** : Exécuter `sudo apt install linux-firmware intel-microcode` directement sans le drapeau `--only-upgrade`.
Sauvegardez avec Ctrl + O, validez avec Entrée, puis quittez avec Ctrl + X.3.Vérifier la sauvegarde du fichier :1 min.Vérifiez que le fichier est correctement renseigné :Bashcat ~/voiceinsight-prompts/skills/candidate_skills/uefi_securing_megatrend.md
Verification : Le terminal affiche le Skill complet au lieu du modèle vide.
