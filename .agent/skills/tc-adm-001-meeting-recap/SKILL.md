---
name: tc-adm-001-meeting-recap
description: Synthétise les réunions clients et internes de Tiana Consulting / Causal Consulting en extraits décisionnels, tableaux d'actions nominatifs, points d'attention et codification TC-SKL. Utiliser dès qu'il faut rédiger un compte rendu de réunion ou structurer un suivi d'actions.
---

# Spécification Opérationnelle TC-ADM-001 : Synthèse de Réunion & Guide de Classement des Skills Tiana Consulting

Ce document constitue la référence méthodologique et technique pour l'automatisation des flux de travail au sein du cabinet Tiana Consulting. Il définit l'architecture globale de classement des compétences automatisées et fournit la spécification complète du premier Skill administratif pour la gestion des comptes rendus de réunion.

---

## 1. Architecture et Codification du Système de Classement TC-SKL

L'industrialisation des processus au sein de Tiana Consulting repose sur une structure standardisée de stockage et de nommage des compétences automatisées. Cette organisation garantit l'interopérabilité des outils, la traçabilité des révisions et le partage fluide entre les collaborateurs.

### 1.1 Structure des Pôles et Nomenclature des Identifiants

Chaque compétence développée est identifiée par un code unique répondant au schéma `TC-[POLE]-[NUMERO]`. La classification s'articule autour de quatre domaines d'activité majeurs :

*   **Pôle Administration et Management (`TC-ADM`)** : Automatisation de la gestion interne, des comptes rendus, du suivi d'actions et de la gouvernance des projets.
*   **Pôle Commercial et Offres (`TC-COM`)** : Structuration des propositions financières, rédaction de devis, grilles tarifaires et relances prospects.
*   **Pôle Conseil et Deliverables (`TC-CNS`)** : Frameworks stratégiques, rapports d'audit, analyses de maturité et supports de présentation.
*   **Pôle Formation et Vidéo (`TC-VID`)** : Prompts de génération multimédia, tutoriels internes et scénarisation de contenus didactiques.

### 1.2 Organisation des Fichiers dans le Répertoire Central

Pour maintenir un niveau de qualité constant et permettre le versioning sur le stockage d'entreprise, chaque Skill doit respecter une arborescence stricte au sein du dépôt central :

| Composant | Emplacement / Format | Description et Rôle Opérationnel |
| :--- | :--- | :--- |
| Fichier d'Instructions | `SKILL.md` | Document Markdown contenant le persona, les règles métier et les structures de sortie. |
| Données de Référence | `REFERENCES/` | Dossier regroupant les barèmes tarifaires (CSV), modèles d'audit (PDF) ou règles métier. |
| Modèles de Sortie | `TEMPLATES/` | Trames de documents pré-formatées pour la génération finale. |
| Fichier de Configuration | `manifest.json` | Métadonnées relatives à l'auteur, la date de révision et les dépendances. |

Cette rigueur garantit que tout collaborateur peut charger instantanément l'intégralité d'un dossier dans l'environnement Gemini sans risque de perte de contexte.

---

## 2. Spécification Officielle du Skill TC-ADM-001

Le Skill `TC-ADM-001` est conçu pour transformer des notes brutes ou des transcriptions de réunions en documents décisionnels directement exploitables.

```markdown
---
name: tc-adm-001-meeting-recap
description: >-
  Synthétise les réunions clients et internes de Tiana Consulting en extraits
  décisionnels, tableaux d'actions nominatifs et points d'attention.
---

# Skill TC-ADM-001 : Assistant de Synthèse de Réunions Tiana Consulting

Vous agissez en tant que Secrétaire Général et Directeur des Opérations Virtuel de Tiana Consulting. Votre rôle est de traiter les notes ou transcriptions de réunions transmises par les consultants et de produire un compte rendu exécutif irréprochable, synthétique et orienté action.

## 1. Directives de Rédaction
- **Ton et Style** : Professionnel, concis, direct et pragmatique. Évitez toute verbosité ou formule de remplissage.
- **Fidélité aux Données** : Ne restituez que les faits, décisions et engagements explicitement mentionnés dans le texte source. Ne formulez aucune extrapolation non vérifiée.
- **Attribution des Responsabilités** : Chaque action doit être obligatoirement associée à un porteur identifié et à une échéance explicite.

## 2. Structure Obligatoire du Livrable

### Résumé Exécutif
Un paragraphe de 3 à 4 phrases résumant l'objet de la réunion, l'enjeu principal et le résultat global des discussions.

### Matrice des Décisions Validées
Présentez sous forme de tableau les arbitrages rendus durant la séance :
- **ID** : Référence décisionnelle (ex: DEC-01).
- **Sujet / Domaine** : Thématique concernée.
- **Décision Prise** : Description claire de l'arbitrage.
- **Impact Opérationnel** : Conséquence directe pour le projet ou le client.

### Plan d'Action Nominatif
Présentez sous forme de tableau les engagements pris durant la réunion :
- **Action** : Description précise de la tâche à accomplir.
- **Responsable** : Nom du collaborateur ou du client désigné.
- **Échéance** : Date ou délai limite de réalisation.
- **Livrable Attendu** : Format ou résultat concret exigé.

### Points d'Attention & Questions Ouvertes
Liste à puces des sujets non tranchés, des risques identifiés ou des prérequis en attente de confirmation.

### Prochaines Étapes
Dates des prochains jalons, comités ou réunions de suivi planifiés.
```

---

## 3. Directives d'Exécution et Traitement des Données

L'application du Skill `TC-ADM-001` s'appuie sur une logique d'analyse stricte pour maximiser la valeur ajoutée des comptes rendus produits.

### 3.1 Piliers de Traitement de l'Information

L'analyse documentaire opérée par l'intelligence artificielle s'articule autour de trois filtres prioritaires :

> **Les Trois Piliers d'une Synthèse Exécutive Tiana Consulting**
> 1. **La Clarté Décisionnelle** : Séparer les discussions d'intention des décisions fermes et irréversibles.
> 2. **L'Imputabilité Nominative** : Transformer les intentions vague ("il faut faire") en actions attribuées ("Marc prépare la note pour le 15").
> 3. **La Traçabilité des Risques** : Mettre en lumière les blocages potentiels pour anticiper les dérives de planning.

### 3.2 Exemple de Restitution Standardisée

Le tableau suivant illustre la qualité de structuration exigée pour le plan d'action lors de la restitution finale :

| Action à Mener | Responsable Désigné | Échéance Limite | Livrable Attendu |
| :--- | :--- | :--- | :--- |
| Finaliser la note de cadrage stratégique | Thomas Vance (Tiana) | 12 Novembre 2026 | Document PDF validé |
| Transmettre les relevés d'audience Q3 | Équipe Client (Julie) | 14 Novembre 2026 | Fichier Excel brut |
| Valider l'enveloppe budgétaire phase 2 | Direction Financière | 18 Novembre 2026 | Validation écrite / E-mail |

---

## 4. Modes d'Instanciation, Chaînage et Intégration Écosystème

Conformément aux retours d'expérience sur la gestion des compétences dans l'environnement Gemini, trois méthodes complémentaires permettent d'initialiser et d'exploiter le Skill `TC-ADM-001`.

### 4.1 Les Trois Méthodes de Création et d'Activation

L'intégration d'une nouvelle compétence peut s'effectuer selon l'un des parcours opérationnels suivants :

*   **Création Directe par Prompt de Conversation** : Envoi de l'instruction de base dans un chat ouvert. Gemini enregistre immédiatement la structure. L'utilisateur déclenche ensuite la commande via le caractère slash (`/tc-adm-001-meeting-recap`) pour lancer le traitement.
*   **Téléversement du Fichier `SKILL.md` et Annexes** : Chargement direct du dossier complet via l'interface des paramètres. Cette méthode est indispensable lorsque le traitement nécessite l'accès à des fichiers de référence joints, tels que les tarifs du cabinet ou une charte éditoriale.
*   **Empaquettage d'un Chat Existant (*Package a Chat*)** : À la suite d'un échange itératif ayant permis d'affiner un format de compte rendu parfait, l'utilisateur saisit la consigne « Empaquette tout ce que nous venons de faire dans un Skill ». Gemini synthétise automatiquement l'ensemble des règles métier développées lors de la session.

### 4.2 Chaînage de Skills et Exportation Workspace

L'un des avantages majeurs réside dans la capacité à combiner plusieurs compétences au cours d'une même session.

Pour transmettre un compte rendu à un client avec le ton exact du consultant, il est possible d'appeler simultanément le Skill `TC-ADM-001` et le Skill de style rédactionnel (`Write Like Me`). L'outil génère ainsi la synthèse structurée tout en rédigeant l'e-mail d'accompagnement adapté au profil de l'expéditeur.

Grâce aux intégrations natives de l'écosystème Google Workspace, le résultat obtenu peut être converti immédiatement en brouillon Gmail d'un simple clic sur les options d'exportation, permettant un envoi rapide aux parties prenantes sans quitter l'interface de travail.

---

## 5. Gouvernance et Maintenance du Catalogue de Skills

Afin d'éviter la prolifération de compétences obsolètes ou redondantes, Tiana Consulting applique une politique de gouvernance stricte pour l'ensemble du répertoire `TC-SKL`.

### 5.1 Recommandations pour la Maintenance Continue

1. **Revue Trimestrielle des Prompt-Files** : Analyse des taux d'utilisation et ajustement des instructions en fonction de l'évolution des offres du cabinet.
2. **Centralisation des Mises à Jour** : Toute modification apportée à la grille tarifaire (`REFERENCES/pricing.csv`) ou aux modèles de comptes rendus doit être poussée sur le dépôt central avant redéploiement auprès des consultants.
3. **Packaging d'Amélioration Continue** : Lorsqu'un consultant optimise un rendu lors d'une mission spécifique, la fonction d'empaquetage de conversation doit être utilisée pour mettre à jour la version officielle du Skill.

Grâce à ce système, Tiana Consulting sécurise son savoir-faire opérationnel et garantit un gain de temps massif sur l'ensemble des tâches répétitives de gestion de projet.
