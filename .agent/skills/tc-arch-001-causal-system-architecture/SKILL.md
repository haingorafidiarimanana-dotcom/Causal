---
name: tc-arch-001-causal-system-architecture
description: Initialise, structure et orchestre l'architecture logicielle systémique de Causal Consulting (The Triple Pillar: causal-conductive, causal-orchestration, causal-cloud), le workflow Git par branches de conscience (discovery, engagement, transformation, integration) et le moteur de reformulation OSBD-Maister-Figure7 avec thermostat d'audit en temps réel.
---

### tc-arch-001-causal-system-architecture

Initialise, structure et orchestre l'architecture logicielle systémique de Causal Consulting (The Triple Pillar: causal-conductive, causal-orchestration, causal-cloud), le workflow Git par branches de conscience (discovery, engagement, transformation, integration) et le moteur de reformulation OSBD-Maister-Figure7 avec thermostat d'audit en temps réel (polarités tension et satisfaction). Utiliser dès qu'il faut créer ou auditer l'arborescence projet Causal Consulting, configurer les branches Git culturelles, générer les scripts Bash d'initialisation ou intégrer le dictionnaire OSBD / 9 piliers de David Maister / Figure 7.

#### Instructions

# Architecture Systémique & Moteur OSBD-Maister Causal Consulting

## Résumé

Cette compétence encode le paradigme **"Le Code comme Miroir de la Conscience"** de Causal Consulting. Elle couple l'architecture modulaire en trois pôles (*The Triple Pillar*), le cycle de branches Git aligné sur la transformation culturelle et le moteur de catégorisation **OSBD + 9 piliers de David Maister + Figure 7** (thermostat d'audit en temps réel).

## Quand utiliser cette compétence

- Initialiser ou vérifier l'arborescence d'un dépôt `causal-consulting` (`causal-conductive`, `causal-orchestration`, `causal-cloud`).
- Créer ou aligner les branches Git de transformation culturelle (`discovery`, `engagement`, `transformation`, `integration`, `main`).
- Générer ou déployer les scripts d'initialisation Bash sur environnement Linux / macOS.
- Implémenter ou enrichir le moteur de reformulation **OSBD** (Observation, Sentiment, Besoin, Demande) relié aux lexiques **Ego / Illusion / Peur / Satisfaction**, aux **9 piliers de David Maister** et au calcul de consistance croisée **Figure 7** (thermostat d'audit en temps réel).

## 1. Architecture Modulaire (The Triple Pillar)

Structurer tout projet autour de trois pôles interconnectés afin d'isoler la charge (notamment le traitement vocal) et de fluidifier les flux asynchrones :

1. **`causal-conductive` (L'Interface de Résonance)** : captation, sensibilité et prétraitement avant analyse.

- Dossiers : `ui`, `cnv`, `acim` (Chat Tiana / introspection sans jugement), `preprocess` (anonymisation Zero-Knowledge HMAC-SHA256 et nettoyage), `router`, `shared`.
2. **`causal-orchestration` (Le Moteur d'Éveil)** : intelligence causale, scoring et corrélation.

- Dossiers : `scoring` (NPS Humain et IRH - Indice de Résonance Humaine), `maister` (grille des 9 piliers), `correlation` (Figure 7 et consistance inter-piliers), `audit` (thermostat en temps réel), `engine`, `shared`.
3. **`causal-cloud` (La Structure d'Intégration)** : persistance longitudinale et scalabilité.

- Dossiers : `api`, `db` (PostgreSQL 16), `auth`, `storage`, `queue` (gestion asynchrone anti-saturation).

## 2. Logique des Branches Git (Miroir Culturel)

Chaque branche correspond à une phase de transformation organisationnelle et cible un périmètre technique strict :

**Branche Git** | **Étape client** | **Focus technique** | **Impact humain**

`discovery` | Adhésion initiale | `ui`, `cnv`, `acim`, `preprocess` | Prise de conscience et observation sans jugement

`engagement` | Compréhension | `scoring` (NPS Humain, IRH), `engine` | Ressentir les dynamiques collectives

`transformation` | Révélation | `maister` (9 piliers), `correlation` (Figure 7) | Identifier les leviers structurels de changement

`integration` | Ancrage | `audit`, `api`, `db`, `queue` | Pérenniser la culture consciente

`main` | Référentiel maître | Consolidation validée | Socle stable de la plateforme

## 3. Script Bash d'Initialisation du Projet

Utiliser `scripts/init_causal_architecture.sh` (ou exécuter les étapes suivantes) pour générer l'arborescence et les branches Git de référence :

```
mkdir -p ~/projects/causal-consulting
cd ~/projects/causal-consulting
git init -b main

mkdir -p causal-conductive/{ui,cnv,acim,preprocess,router,shared}
mkdir -p causal-orchestration/{scoring,maister,correlation,audit,engine,shared}
mkdir -p causal-cloud/{api,db,auth,storage,queue}

touch causal-conductive/README.md causal-orchestration/README.md causal-cloud/README.md
git add .
git commit -m "Chore: Initialisation de l'architecture systémique Causal Consulting"

for branch in discovery engagement transformation integration; do
  git checkout -b "$branch" main
done
git checkout main
```

## 4. Pipeline OSBD-Maister-Figure7 & Thermostat Temps Réel

Consulter `references/osbd_maister_thermostat.json` pour le référentiel complet des lexiques et piliers. Appliquer la séquence de traitement en 4 étapes :

1. **Analyse du Sentiment (`polarity`: `tension` ou `satisfaction`)** :

- En mode `tension` : détecter l'ancrage dans l'ego, la peur, la frustration, l'illusion ou l'épuisement, puis extraire les faits bruts enfouis pour les reclasser en **Observation**.
- En mode `satisfaction` : détecter la juste compensation, la reconnaissance équitable ou l'apaisement pour consolider la stabilité du pilier sans tomber dans l'illusion de complaisance.
2. **Qualification de l'Observation (9 piliers de David Maister)** :

- Rattacher les faits observables aux mots qualifiants du pilier (`id` 1 à 9) sans jugement interprétatif.
3. **Double évaluation du Besoin** :

- **Niveau A (immédiat)** : mesurer l'écart ou la satisfaction sur les 6 valeurs personnelles (`sécurité psychologique`, `respect`, `honneur`, `ambition`, `autonomie`, `enthousiasme`).
- **Niveau B (structurant)** : associer les **valeurs à acquérir** propres au pilier David Maister détecté.
4. **Génération de la Demande (Synthèse OSB) & Recalcul Figure 7** :

- Formuler une demande concrète, positive et négociable qui résume **Observation + Sentiment clarifié + Besoin**.
- Recalculer le score du pilier pondéré par la consistance des piliers liés (`reinforcing_pillars`, multiplicateur `0.65` à `1.25`) afin de mettre à jour la température du thermostat (`Froid / Aligné`, `Tiède / Vigilance`, `Chaud / Friction`, `Surchauffe / Rupture`).

## Points de vigilance (Gotchas)

- **Isolation des branches** : créer chaque branche de parcours (`discovery`, `engagement`, `transformation`, `integration`) depuis `main` plutôt qu'en cascade afin d'éviter de mélanger des dépendances non validées entre couches.
- **Stack cible** : privilégier JavaScript/TypeScript, Bash Linux/macOS et PostgreSQL 16 natif (ou rootless Podman) conformément à l'environnement de production Causal Consulting.
- **Contrôle humain** : conserver la validation humaine avant l'envoi final d'une reformulation OSBD ou la validation définitive d'un score d'audit.