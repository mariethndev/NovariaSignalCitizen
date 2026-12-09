# Parcours, écrans et critères d'acceptation – Équipe <nom>

> Trame du **Chantier 1** (2 décembre matin, CIT 01). À placer dans `docs/parcours.md`.
> Chaque critère reçoit un identifiant (`CA-xx`) : la fiche de recette du 9 décembre y renverra.

## 1. Publics et interfaces

| Public | Objectif principal | Appareil dominant | Interface | Mission |
|---|---|---|---|---|
| Habitant | <signaler un problème et suivre sa résolution> | <mobile> | Landing → application citoyenne Symfony | CIT 02, CIT 03 |
| Agent municipal | <…> | <poste fixe> | Dashboard React | CIT 04 |
| Élu (lecture) | <…> | <…> | Dashboard React, profil lecteur | CIT 04 |

## 2. Parcours citoyen (de la landing au suivi)

1. <La personne arrive sur la landing depuis…>
2. <Elle clique « Signaler un problème » → écran `citoyen/signalements/nouveau`>
3. <…>
4. <Elle retrouve son signalement SIG-xxx et voit le statut changé par l'agent>

Point de passage à faire démontrer : **une action de la landing conduit à l'application citoyenne**.

## 3. Parcours agent

1. <…>

## 4. Matrice des 4 états (par écran qui charge des données)

| Écran | Chargement | Vide | Erreur | Succès |
|---|---|---|---|---|
| Liste des signalements (agent) | <squelette + « Chargement… » annoncé> | <« Aucun signalement ne correspond… »> | <message + Réessayer (sauf 401/403)> | <liste + compteur> |
| Suivi citoyen | | | | |
| FAQ de la landing | | <contenu de secours> | <contenu de secours + 112> | |
| <…> | | | | |

## 5. Maquettes annotées mobile first

Lien ou fichier : <docs/maquettes/…>. Annoter au minimum : ordre de lecture, cible tactile ≥ 44 px,
focus visible, emplacement des erreurs, ce qui change à partir de 48 rem.

## 6. Critères d'acceptation (Étant donné / Quand / Alors)

| ID | Mission | Étant donné | Quand | Alors |
|---|---|---|---|---|
| CA-01 | CIT 02 | je suis sur la landing au clavier | j'appuie sur Tab | le lien « Aller au contenu » apparaît en premier |
| CA-02 | CIT 03 | j'envoie le formulaire avec un titre de 3 caractères | le serveur valide | la page revient (HTTP 422) avec l'erreur sous le champ et mes autres saisies conservées |
| CA-03 | CIT 04 | je suis agent et le signalement est « Nouveau » | je clique « Prendre en charge » | le statut « En cours » n'apparaît qu'après la réponse du serveur |
| CA-04 | CIT 05 | un collègue a déjà pris en charge ce signalement | je clique à mon tour | un message explique le conflit (409) et l'état réel s'affiche |
| CA-xx | | | | |

Règle : un critère est **vérifiable par quelqu'un qui ne connaît pas le projet**. Pour chaque cas nominal, écrivez au moins un cas d'échec.

## 7. Contrat d'interface avec l'API pédagogique

Voir `docs/contrat-api.yaml`. Relu par : <nom>. Date de validation : <date>.
