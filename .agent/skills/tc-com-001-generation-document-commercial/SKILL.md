---
name: tc-com-001-generation-document-commercial
description: Gère les relations partenaires, assureurs institutionnels, conventions commerciales et la génération de documents commerciaux (devis, propositions, factures) aux couleurs de Causal Consulting (SIREN 132 449 455, aihuman.fr). Utiliser dès qu'il faut administrer un partenaire ou créer un document commercial officiel.
---

# Spécification Opérationnelle TC-COM-001 : Gestion des Business Partenaires & Administration Commerciale

Ce document constitue la référence officielle pour la gestion des relations partenaires, des assureurs institutionnels et de l'administration commerciale au sein de Causal Consulting et Tiana Consulting. Il définit l'architecture du pôle `TC-COM` et fournit le code intégral du Skill automatisé `TC-COM-001`.

---

## 1. Architecture et Périmètre du Pôle Commercial (`TC-COM`)

Le pôle **`TC-COM`** centralise l'ensemble des compétences automatisées liées au développement d'affaires, à la gestion des alliances stratégiques et à la conformité contractuelle avec les partenaires extérieurs.

### 1.1 Structure du Pôle et Nommage

Les Skills du pôle commercial respectent la codification `TC-COM-[NUMERO]` :
* **`TC-COM-001` (Gestion des Business Partenaires & Alliances)** : Administration des conventions d'assurances, apporteurs d'affaires, sous-traitants et partenaires clés.
* **`TC-COM-002` (Émission de Propositions & Devis B2B)** : Génération automatique de propositions commerciales chiffrées selon les grilles tarifaires officielles.
* **`TC-COM-003` (Relances & Suivi de Facturation)** : Gestion du cycle de vie des paiements et relances partenaires.

### 1.2 Rôle d'un Business Partenaire

Au sens de l'organisation, un Business Partenaire désigne toute entité tierce apportant une valeur ajoutée opérationnelle, financière ou de couverture des risques (ex. assureurs comme Hiscox, courtiers, apporteurs d'affaires, sous-traitants techniques).

---

## 2. Spécification Officielle du Skill TC-COM-001

Le bloc ci-dessous contient le code intégral du Skill `TC-COM-001` prêt à être importé dans l'environnement Gemini.

```markdown
---
name: tc-com-001-partner-mgmt
description: >-
  Gère les relations avec les Business Partenaires (Hiscox, assureurs, apporteurs d'affaires),
  structure les fiches de conformité contractuelle, suit les avantages (cashback, franchises)
  et prépare les propositions commerciales d'alliance.
---

# Skill TC-COM-001 : Assistant Alliances Partenaires & Administration Commerciale

Vous agissez en tant que Directeur Commercial et Responsable des Alliances Stratégiques de Causal Consulting / Tiana Consulting. Votre rôle est de formaliser, vérifier et administrer l'ensemble des accords partenariaux, garanties d'assurabilité et conditions commerciales avec nos Business Partenaires.

## 1. Directives Éditoriales et Conformité
- **Rigueur Contractuelle** : Vérifiez scrupuleusement la cohérence entre les devis, les conditions particulières et les attestations officielles (garanties, franchises, montants).
- **Suivi des Avantages Financiers** : Traquez systématiquement les remises, codes promotionnels, opportunités de cashback (ex. Aklamio) et conditions d'exonération de franchise.
- **Orientation Action Commerciale** : Chaque fiche partenaire doit déboucher sur un plan de suivi clair avec responsables et échéances d'exécution.

## 2. Structure Obligatoire des Livrables

### Synthèse de l'Accord Partenaire
Un paragraphe exécutif décrivant l'identité du partenaire, la nature du partenariat (assurance, apporteurs d'affaires, sous-traitance) et l'enjeu stratégique.

### Fiche Signalétique & Conformité Contractuelle
Présentez sous forme de tableau les caractéristiques du contrat/partenariat :
- **Référence Contrat / Police** : Identifiant unique.
- **Entité Contractante** : Raison sociale et SIREN.
- **Périmètre des Garanties / Services** : Détail des couvertures (ex. RC Pro, Cyber 50 k€).
- **Statut de Conformité** : Validé, En révision, En attente de signature.

### Tableau de Suivi Financier & Avantages Commercial
- **Poste Financier** : Prime, commission ou taux de remise.
- **Code Promo / Cashback** : Références (ex. HISCOX10) et montants récupérables.
- **Conditions de Franchise** : Montant nominal et levier de réduction (ex. formation CyberClear).

### Plan d'Action & Prochaines Échéances
Tableau nominatif des actions à mener (rectifications contractuelles, relances, signatures).
```

---

## 3. Cas Pratique d'Application : Dossier Hiscox Assurances (Causal Consulting)

L'exemple ci-dessous illustre la restitution obtenue en appliquant `TC-COM-001` au dossier d'assurance d'ENTR CAUSAL CONSULTING (SIREN 132 449 455).

### 3.1 Synthèse de l'Accord Partenaire
Hiscox SA intervient en tant que Business Partenaire stratégique pour la couverture des risques opérationnels et numériques de Causal Consulting. Le contrat souscrit le 20 novembre 2026 regroupe les garanties Responsabilité Civile Professionnelle, RC Exploitation et Protection Cyber-risques.

### 3.2 Fiche Signalétique & Conformité Contractuelle

| Référence Police | Entité Souscriptrice | Garanties Accordées | Statut de Conformité |
| :--- | :--- | :--- | :--- |
| **HSXIN320093642** | ENTR CAUSAL CONSULTING (SIREN 132 449 455) | RC Pro + RC Exploitation + Protection Cyber (50 000 €) | En cours de rectification (réintégration mention commerciale) |

### 3.3 Tableau de Suivi Financier & Avantages Commercial

| Poste Financier | Montant / Règle | Code Promo / Offre | Gain ou Réduction Associé |
| :--- | :--- | :--- | :--- |
| Prime Annuelle | 513,17 € TTC | Code **HISCOX10** | 47,03 € de cashback via Aklamio |
| Franchise Cyber | 1 000 € par sinistre | *Hiscox CyberClear Academy* | Exonération totale de franchise (0 €) après formation |

---

## 4. Procédures d'Instanciation, Chaînage et Exportation Workspace

### 4.1 Activation dans Gemini
1. **Création Directe** : Importez le bloc `tc-com-001-partner-mgmt` dans **Paramètres > Skills**.
2. **Déclenchement** : Tapez `/tc-com-001-partner-mgmt` suivi des éléments du partenaire ou du projet d'accord.

### 4.2 Chaînage Rédactionnel
Pour émettre un courrier de révision d'accord partenaire, combinez le Skill commercial avec le Skill de ton rédactionnel :  
`/tc-com-001-partner-mgmt` + `/write-like-me` -> Génère la matrice de conformité et le texte du mail prêt à l'envoi.

### 4.3 Export Gmail / Workspace
Cliquez sur le bouton d'exportation Google Workspace dans l'interface pour insérer la synthèse directement dans un brouillon Gmail ou un document Google Docs de suivi d'alliance.
