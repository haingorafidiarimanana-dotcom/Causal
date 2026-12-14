---
name: verify-mok-fingerprint
description: "Procédure d'inspection et de comparaison d'empreintes (fingerprint/serial) entre la clé MOK.der et les modules noyau signés (Nvidia/DKMS)."
role: "Security & Infrastructure Agent"
trigger: "Vérification d'intégrité de clé MOK, erreur de signature de module noyau, contrôle post-recompilation DKMS ou validation de clé sous Megatrend."
status: "verified"
author: "tiana"
date: "2026-11-03"
---

## Contexte & Objectifs
Vérifier l'alignement exact entre le certificat MOK enregistré sous `/root/mok-keys/MOK.der` et les clés de signature réellement intégrées dans les modules noyau compilés par DKMS (ex. `nvidia.ko`), en contournant les restrictions de permissions d'accès root.

## Prérequis
- **Droits** : `sudo` / `root` requis pour accéder au dossier `/root/mok-keys/`
- **Dépendances** : `openssl`, `mokutil`, `kmod` (`modinfo`)

## Protocole d'Exécution & Commandes

### 1. Extraction de l'empreinte et du numéro de série du certificat MOK
Utiliser systématiquement `sudo` pour lire le fichier certifié sous `/root/` :
```bash
# Obtenir l'empreinte SHA-1 du certificat MOK
sudo openssl x509 -in /root/mok-keys/MOK.der -inform DER -noout -fingerprint

# Obtenir le numéro de série du certificat MOK
sudo openssl x509 -in /root/mok-keys/MOK.der -inform DER -noout -serial


2. Inspection des métadonnées du module noyau signé

Extraire la clé de signature du module compilé sous DKMS pour le noyau actif :
Bash

modinfo /lib/modules/$(uname -r)/updates/dkms/nvidia.ko* | grep -E "^(signer|sig_key)"

3. Contrôle de correspondance & Clés enregistrées dans le noyau

Vérifier que la clé est bien reconnue et chargée dans la NVRAM du système :
Bash

mokutil --list-enrolled | grep -A 4 "Megatrend"

Verification du succès

    L'emprunte ou le numéro de série extrait de /root/mok-keys/MOK.der correspond exactement au champ sig_key extrait par modinfo.

    Le champ signer affiche Megatrend Secure Boot Module Signature key (ou CN=Megatrend Cluster Custom MOK).

Diagnostic des erreurs fréquentes

    Permission denied lors de l'exécution de openssl : L'utilisateur standard tente d'accéder directement à /root/mok-keys/MOK.der. Ajouter sudo devant la commande openssl.

    sig_key ne correspond pas : DKMS a compilé avec une clé antérieure. Lancer une re-signature forcée via sudo dkms build nvidia/<version> -k $(uname -r) --force.


---

### Étape 3 : Sauvegarder et commiter le Skill dans Git

<Steps>
  <Step subtitle="1 min" title="Sauvegarder et fermer dans nano">
    Faites **`Ctrl + O`**, appuyez sur **`Entrée`**, puis quittez avec **`Ctrl + X`**.
  </Step>

  <Step subtitle="1 min" title="Vérifier le contenu du fichier">
    Exécutez la commande suivante pour confirmer que la syntaxe est correcte :

    ```bash
    cat ~/voiceinsight-prompts/skills/candidate_skills/verify_mok_fingerprint.md
    ```
    *Verification :* Le terminal affiche l'intégralité du Skill avec ses métadonnées YAML.
  </Step>

  <Step subtitle="2 min" title="Commiter les deux Skills dans le dépôt Git">
    Ajoutez et enregistrez les compétences créées dans le dépôt Git `voiceinsight-prompts` :

    ```bash
    cd ~/voiceinsight-prompts
    git add skills/candidate_skills/
    git commit -m "feat(skills): add uefi_securing_megatrend and verify_mok_fingerprint candidate skills"
    ```
    *Verification :* Exécutez `git status`. Le répertoire de travail doit être propre (*working tree clean*).
  </Step>
</Steps>

---

<ElicitationsGroup message="Quelle est la prochaine étape pour votre gestion des Skills ?">
  <Elicitation label="Pousser vers GitHub" query="Donne-moi la commande pour pousser (git push) les nouveaux commits de voiceinsight-prompts vers GitHub."/>
  <Elicitation label="Créer le hook Pre-commit" query="Comment créer un script de validation automatique pour vérifier que tous les futurs Skills respectent le format YAML ?"/>
  <Elicitation label="Spécifier l'agent OpenClaw" query="Rédige la spécification de l'agent OpenClaw qui lira automatiquement ce dossier candidate_skills."/>
</ElicitationsGroup>

<FollowUp label="Voulez-vous pousser ces modifications Git sur le dépôt distant GitHub ?" query="Donne-moi les commandes Git pour effectuer le push des nouveaux Skills vers le dépôt distant GitHub."/>
