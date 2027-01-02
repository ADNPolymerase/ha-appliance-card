# HA Appliance Card

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/v/release/ADNPolymerase/ha-appliance-card?sort=semver)](https://github.com/ADNPolymerase/ha-appliance-card/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/ADNPolymerase/ha-appliance-card/blob/main/LICENSE)

**Vos appareils, dessinés et animés selon leur état réel.** Le tambour tourne pendant la lessive, le robot quitte sa base, les panneaux s'allument au soleil, le feu brûle dans la cheminée.

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/hero.webp" alt="Seize appareils animés par HA Appliance Card" width="100%">

<p align="center">
<a href="https://adnpolymerase.github.io/ha-appliance-card/docs/demo.html?view=live&lang=fr"><b>▶ Essayer la démo en ligne</b></a> (tous les appareils, en clair ou en sombre, sans Home Assistant)
&nbsp;·&nbsp;
<a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=ADNPolymerase&repository=ha-appliance-card&category=plugin"><b>Installer avec HACS</b></a>
</p>

<p>
<a href="https://github.com/ADNPolymerase/ha-appliance-card/blob/main/README.md"><img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/lang-en.svg" alt="Read in English" height="48"></a>
<a href="https://buymeacoffee.com/adnpolymerase" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-orange.png" alt="Buy Me A Coffee" height="48"></a>
<a href="https://adnpolymerase.github.io/HA/" target="_blank"><img src="https://raw.githubusercontent.com/ADNPolymerase/HA/main/assets/site-button.svg" alt="Lien vers mon github.io pour mes autres projets" height="48"></a>
</p>

## Fonctionnalités

- **86 types d'appareils, plus de 180 modèles dessinés**, animés pendant qu'ils travaillent et figés à l'arrêt. Le type est reconnu tout seul, d'après l'entité et la marque et le modèle de son appareil, ou choisi avec `appliance_type`.
- **Toutes les intégrations** : chaque champ est une entité à choisir. Une simple prise connectée suffit, sa puissance dit si l'appareil chauffe, lave ou essore.
- **L'état compris** : `Idle`, `RUNNING`, `En marche`… deviennent veille, en cours, pause, terminé, différé ou erreur, avec l'étape du cycle (lavage, rinçage, essorage…).
- **Ce qui compte pour chaque appareil** : programme, temps restant, porte, alertes, niveaux, températures, énergie et coût, marche du jour.
- **Des commandes** (démarrer, pause, stop, allumer) avec protection contre les appuis accidentels.
- **Complète ou compacte**, au thème clair ou sombre de Home Assistant.
- **17 langues** et un éditeur visuel en cinq onglets : on choisit l'entité, la carte propose le type et remplit le reste depuis l'appareil.

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/screenshot.fr.png" alt="HA Appliance Card screenshot" width="100%">

## Projets liés

Certaines demandes ont leur propre carte :

| Vous voulez | Carte |
|---|---|
| Un portail, une porte de garage ou une porte d'entrée avec serrure connectée | [HA Gate Card](https://github.com/ADNPolymerase/ha-gate-card) |
| Un capteur de présence (radar mmWave, PIR) | [Presence Sensor Card](https://github.com/ADNPolymerase/ha-presence-sensor-card) |
| Une imprimante papier : encre ou toner, bacs, message d'état | [HA Printer Card](https://github.com/ADNPolymerase/ha-printer-card) |
| Le niveau d'une cuve de dosage (chlore, pH-, pH+, floculant) | [Dosing Tank Card](https://github.com/ADNPolymerase/ha-dosing-tank-card) |

## Galerie

Clique sur une famille pour voir ses appareils en marche. Les dessins sont montrés avec `illustration_backdrop: state`, la tuile derrière chacun prenant la couleur de son état.

<details>
<summary><b>Linge et vaisselle</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-laundry.fr.webp" alt="Linge et vaisselle">

</details>

<details>
<summary><b>Cuisine</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-kitchen.fr.webp" alt="Cuisine">

</details>

<details>
<summary><b>Barbecues et fumoirs à pellets</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-grills.fr.webp" alt="Barbecues et fumoirs à pellets">

</details>

<details>
<summary><b>Chauffage et climat</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-climate.fr.webp" alt="Chauffage et climat">

</details>

<details>
<summary><b>Thermostats et vannes thermostatiques</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-thermostats.fr.webp" alt="Thermostats et vannes thermostatiques">

</details>

<details>
<summary><b>Purificateurs et ventilateurs</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-air.fr.webp" alt="Purificateurs et ventilateurs">

</details>

<details>
<summary><b>Animaux</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-pets.fr.webp" alt="Animaux">

</details>

<details>
<summary><b>Litières</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-litter.fr.webp" alt="Litières">

</details>

<details>
<summary><b>Garage et atelier</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-garage.fr.webp" alt="Garage et atelier">

</details>

<details>
<summary><b>Mobilité électrique</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-mobility.fr.webp" alt="Mobilité électrique : trottinettes, vélo, gyropode et moto">

</details>

<details>
<summary><b>Réseau et serveurs</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-network.fr.webp" alt="Réseau et serveurs">

</details>

<details>
<summary><b>Robots et aspirateurs : robots, tondeuses, aspirateurs balais et laveurs de sol</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-robots.fr.webp" alt="Robots et aspirateurs : robots, tondeuses, aspirateurs balais et laveurs de sol">

</details>

<details>
<summary><b>Pompes de piscine</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-pool.fr.webp" alt="Pompes de piscine">

</details>

<details>
<summary><b>Arrosage</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-watering.fr.webp" alt="Arrosage">

</details>

<details>
<summary><b>Énergie : panneaux solaires et batteries domestiques</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-energy.fr.webp" alt="Énergie : panneaux solaires et batteries domestiques">

</details>

<details>
<summary><b>Pèse-personnes</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-scales.fr.webp" alt="Pèse-personnes">

</details>

<details>
<summary><b>Onduleurs</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-ups.fr.webp" alt="Onduleurs">

</details>

<details>
<summary><b>Diffuseurs et ventilation</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-diffusers.fr.webp" alt="Diffuseurs et ventilation">

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-ventilation.fr.webp" alt="VMC">

</details>

<details>
<summary><b>Caméras</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-cameras.fr.webp" alt="Caméras">

</details>

<details>
<summary><b>Lampes</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-lamps.fr.webp" alt="Lampes">

</details>

<details>
<summary><b>Boîtes aux lettres et sonnettes</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-mailboxes.fr.webp" alt="Boîtes aux lettres et sonnettes">

</details>

<details>
<summary><b>Détecteurs de fumée, CO, fuite, ouverture, vibration et bris de vitre</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-detectors.fr.webp" alt="Détecteurs de fumée, CO, fuite, ouverture, vibration et bris de vitre">

</details>

<details>
<summary><b>Enceintes</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-speakers.fr.webp" alt="Enceintes">

</details>

<details>
<summary><b>Consoles de jeu</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-consoles.fr.webp" alt="Consoles de jeu">

</details>

<details>
<summary><b>Boîtiers de streaming</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-streamers.fr.webp" alt="Boîtiers de streaming">

</details>

<details>
<summary><b>Capteurs de température, d'humidité et de CO₂</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-climate_sensors.fr.webp" alt="Capteurs de température et d'humidité">

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-co2.fr.webp" alt="Capteurs de CO₂">

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-switchbot.fr.webp" alt="Thermomètres SwitchBot">

</details>

<details>
<summary><b>Volets, stores, pergolas, stores bannes et rideaux</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-covers.fr.webp" alt="Volets, stores, pergolas et stores bannes">

</details>

<details>
<summary><b>Ballons tampons, circulateurs, solaire thermique et poêles à bois</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-heat_storage.fr.webp" alt="Ballons tampons, circulateurs, solaire thermique et poêles à bois">

</details>

<details>
<summary><b>Cheminées au gaz</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-fireplaces.fr.webp" alt="Cheminées au gaz">

</details>

<details>
<summary><b>Pousse-boutons</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-fingerbots.fr.webp" alt="Pousse-boutons">

</details>

<details>
<summary><b>Vannes d'arrivée motorisées</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-valves.fr.webp" alt="Vannes d'arrivée motorisées">

</details>

<details>
<summary><b>Séchoirs muraux</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-racks.fr.webp" alt="Séchoirs muraux">

</details>

<details>
<summary><b>Robots de cuisine</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-foodproc.fr.webp" alt="Robots de cuisine">

</details>

<details>
<summary><b>Projecteur à détecteur et spot sur arbre</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-floodlights.fr.webp" alt="Projecteur à détecteur et spot sur arbre">

</details>

<details>
<summary><b>Enceintes Focal, amplis audio-vidéo, WiiM Amp et Lenovo Smart Clock</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-hifi.fr.webp" alt="Enceintes Focal, amplis audio-vidéo, WiiM Amp et Lenovo Smart Clock">

</details>

<details>
<summary><b>Écrans et tablettes</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-screens.fr.webp" alt="Écrans et tablettes">

</details>

<details>
<summary><b>Santé et confort : tensiomètres, massage des pieds, couverture chauffante, WC lavant</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-health.fr.webp" alt="Santé et confort : tensiomètres, massage des pieds, couverture chauffante, WC lavant">

</details>

<details>
<summary><b>Atelier : outils au travail selon leur prise, prise seule, batterie d'outil</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-workshop.fr.webp" alt="Atelier : outils au travail selon leur prise, prise seule, batterie d'outil">

</details>

<details>
<summary><b>Dehors : anémomètres, bouteilles de propane, thermomètres de cuisson</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-outdoor.fr.webp" alt="Dehors : anémomètres, bouteilles de propane, thermomètres de cuisson">

</details>

<details>
<summary><b>Autour de la maison : congélateurs, pompes, plancher chauffant, spa, sauna, aquarium, compteur, sèche-cheveux</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-house.fr.webp" alt="Autour de la maison : congélateurs, pompes, plancher chauffant, spa, sauna, aquarium, compteur, sèche-cheveux">

</details>

<details>
<summary><b>L'hiver arrive</b></summary>

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-winter.fr.webp" alt="L'hiver arrive : appareils rangés pour l'hiver">

</details>

## Installation

### Par HACS

1. Dans HACS, cherche **HA Appliance Card** et installe-la.
2. Ajoute une carte `custom:ha-appliance-card` à ton tableau de bord.

### À la main

1. Télécharge tous les fichiers de la [dernière release](https://github.com/ADNPolymerase/ha-appliance-card/releases/latest) (`ha-appliance-card.js`, son éditeur, ses dessins et ses fichiers de langue) et dépose-les ensemble dans `config/www/`. Sans les fichiers de langue, la carte s'affiche en anglais, et sans le fichier d'un dessin, elle s'affiche sans dessin.
2. Ajoute la ressource `/local/ha-appliance-card.js`, type **Module JavaScript**, dans **Paramètres > Tableaux de bord > Ressources**.
3. Ajoute une carte `custom:ha-appliance-card`. Une installation manuelle est à refaire à chaque release.

## Éditeur visuel

Une nouvelle carte ne demande qu'une chose : l'entité principale de l'appareil (ou juste une prise 😉). La carte en déduit un type, à garder ou à changer, puis remplit les autres entités qu'elle trouve sur l'appareil.

Le menu des types est rangé par famille : linge, cuisine, chauffage et eau chaude, air et climat, multimédia, sécurité et accès, ménage et soin, jardin, piscine et spa, éclairage et déco, atelier, énergie et mobilité, animaux, réseau et serveurs.

L'éditeur range ensuite tout en cinq onglets :

| Onglet | Ce qu'il contient |
|---|---|
| **Appareil** | L'entité principale, le nom, le type, la source (intégration ou prise connectée) et le modèle. |
| **Entités** | Les entités utilisées, les autres à ajouter en pastilles, les lignes d'info en plus, les alertes, et les lignes affichées sur la carte (l'œil en masque une, la poignée la déplace). |
| **Affichage** | Dessin, texte et lignes, mise en page. |
| **Actions** | Les boutons, leur déclenchement, l'appui sur le dessin, les interrupteurs dans les coins. |
| **Avancé** | La langue, le texte brut, la correspondance des valeurs. |

L'éditeur YAML garde toutes les options, pour ceux qui le préfèrent.

## Configuration

Seule `state_entity` est obligatoire, sauf quand une autre entité en dit assez : un réfrigérateur (une sonde ou un contact de porte), une borne de recharge (sa prise ou son compteur), un distributeur de croquettes (son bouton ou ses compteurs), un écran, une pompe de piscine, des panneaux solaires et les types dessinés sur prise connectée (leur `power_entity`), une batterie domestique ou un onduleur (son niveau, sa puissance ou sa tension d'entrée), une multiprise (ses `outlets`). Dans l'éditeur visuel, choisir l'entité d'état pré-remplit les autres champs.

<details>
<summary><b>Options communes</b></summary>

| Option | Description |
|---|---|
| `state_entity` | **Obligatoire**, sauf dans les cas listés plus haut (frigo, borne de recharge, distributeur, écran, pompe de piscine, solaire, batterie, onduleur, multiprise, types sur prise connectée). Entité portant l'état de l'appareil, de n'importe quel domaine. |
| `state_map` | Table état brut → `idle` \| `running` \| `preheating` \| `keep_warm` \| `paused` \| `done` \| `delayed` \| `error`. Fixe le libellé, la couleur et l'animation. La clé `"*"` ramasse tous les états qui dépassent (voir plus bas), et sur un lave-linge, un sèche-linge ou un lave-vaisselle les étapes (`washing`, `spinning`...) sont aussi des cibles. Aussi dans l'éditeur visuel. |
| `state_show_raw` | `true` affiche le texte de l'entité plutôt que le libellé de la carte, tel que Home Assistant l'affiche (un climatiseur lit `Froid`, pas `cool`). |
| `controls_activation` | Comment les boutons de commande réagissent : `tap` (par défaut) les actionne tout de suite, `confirm` demande un second appui dans les 3 secondes (le bouton passe au rouge entre les deux), `hold` seulement après un appui long, `off` jamais depuis la carte (un appui long ouvre l'entité). En YAML, l'écrire entre guillemets, `controls_activation: "off"` : un `off` nu est lu comme `false` (la carte le traite quand même comme `off`). Utile contre les appuis accidentels et les petits doigts. Sur téléphone, l'application Companion vibre quand une commande agit. |
| `controls_always` | Sur une machine à cycle, chaque bouton n'apparaît que quand il peut agir : démarrer à l'arrêt, pause en marche, reprendre en pause, stop pendant un cycle ou un départ différé, marche/arrêt hors cycle, et seulement marche/arrêt quand l'appareil est éteint. `true` affiche tous les boutons tout le temps. |
| `show_unavailable_controls` | Un bouton dont l'entité est absente ou indisponible est masqué. `true` l'affiche quand même. |
| `name` | Titre de la carte. Par défaut, le nom de l'appareil de l'entité d'état (« Eaton3S550 » plutôt que « Eaton3S550 Code d'état »), ou celui de l'entité quand elle n'a pas d'appareil ; sans elle (un frigo, un distributeur ou une borne lus par leurs autres entités), le nom du type. |
| `compact` | `true` masque l'illustration. `side` la dessine en petit (72 px) à gauche, avec le nom et l'état à côté, et les lignes dessous sur toute la largeur. Dans les deux cas, les boutons et les interrupteurs de coin remontent sur la ligne du nom : la carte n'a plus de rangée de boutons à elle. |
| `compact_lines` / `compact_lines_open` | Avec `compact: side`, où vont les lignes d'informations : `below` (défaut, sous la ligne, sur toute la largeur), `beside` (à côté du dessin sous le nom, sur deux colonnes, le libellé au survol) ou `toggle` (masquées, un chevron à côté du nom les affiche à côté du dessin et les masque à nouveau). Le choix du chevron est retenu par chaque navigateur pour cette carte ; `compact_lines_open: true` le fait partir ouvert. |
| `illustration_size` | Taille du dessin, de `0.3` à `1.6` fois la sienne (`1` par défaut), dans tous les modes. Le texte garde sa taille. Un curseur dans l'éditeur. |
| `animations` | `false` arrête toutes les animations de la carte : le dessin suit toujours l'état, mais rien ne bouge. Pour une tablette lente, ou un ordinateur qui lit une vidéo à côté du tableau de bord. `true` par défaut, sauf si le système demande de réduire les animations : la carte le suit. |
| `font_scale` | Taille du texte, de `0.7` à `1.4` fois la sienne (`1` par défaut). Le dessin garde sa taille. Un curseur dans l'éditeur. |
| `show_name` / `show_state` / `show_lines` | `false` masque le nom, la ligne d'état, ou les lignes d'informations (et la barre de progression avec elles). Tous affichés par défaut. Les trois à `false` avec `show_controls: false`, la carte n'affiche que son dessin. |
| Largeur dans un tableau de bord en sections | Pleine largeur par défaut, jusqu'à deux colonnes, comme la carte bouton de Home Assistant : on la redimensionne dans l'éditeur du tableau de bord. Sur une carte étroite, le dessin rétrécit à la place disponible, les marges et les icônes des coins se resserrent et le nom passe à la ligne. Une carte réglée pour n'afficher que son dessin (`show_name`, `show_state` et `show_lines` à `false`) part sur trois colonnes. |
| `show_controls` | `false` masque tous les boutons sous le dessin, pour une carte qu'on allume en touchant le dessin (`illustration_tap_action: toggle`). Le bouton de lumière dans le coin a `show_light_button`. |
| `show_state_duration` | `true` ajoute à la ligne d'état depuis combien de temps l'état dure, lu sur l'entité d'état : `Allumé · 2h35`, `Éteint · 3j 5h`. Désactivé par défaut. |
| `transparent` | `true` retire le fond, la bordure et l'ombre de la carte, pour une carte posée sur le fond d'une tablette murale. |
| `values_right` | `true` place les valeurs des lignes contre le bord droit, comme les lignes d'entités de Home Assistant. Les lignes sans libellé et celles à côté du dessin en mode compact gardent leur place. |
| `lines_layout` | `list` (défaut, les unes sous les autres) \| `columns` (deux colonnes) \| `tiles` (deux colonnes de tuiles, le libellé en petit au-dessus et la valeur dessous). |
| `fill_height` | `true` fait occuper à la carte toute la hauteur de sa case, boutons en bas : deux cartes côte à côte ont alors la même hauteur. Désactivé par défaut, car à côté d'une carte bien plus haute, la carte s'étirerait jusqu'à sa hauteur. |
| `fill_center` | Avec `fill_height`, `true` place le dessin et son texte au milieu de cette hauteur au lieu d'en haut ; les boutons restent en bas (#193). |
| `illustration_frame` | `true` pose chaque dessin en bas d'un cadre de la hauteur complète : deux cartes côte à côte dont les dessins n'ont pas la même hauteur, comme un robot avec sa station à côté d'un robot sur une simple base, ont alors leur sol au même niveau. Désactivé par défaut. |
| `illustration_backdrop` | `neutral` pose une tuile arrondie discrète derrière le dessin, `state` la même tuile teintée par la couleur de l'état (bleu en marche, orange qui chauffe, vert terminé), pour qu'un mur de cartes se lise comme un ensemble. Mêlée au fond de la carte, elle reste douce sur un thème sombre. Aucune par défaut ; la galerie est montrée avec `state`. |
| `done_alert` | `true` fait pulser un badge vert sur le dessin en fin de cycle, jusqu'à l'ouverture de la porte ou un appui sur le badge. Pour les appareils à cycle (lave-linge, sèche-linge, lave-vaisselle, four…). |
| `door_reminder` | lave-linge, sèche-linge, lave-vaisselle avec une `door_entity` : *Fini depuis 25 min, porte toujours fermée*, jusqu'à l'ouverture de la porte. `true` le dit dès la fin du cycle, un nombre attend autant de minutes. Une ouverture pendant que le tableau de bord était fermé est retrouvée dans l'historique. |
| `illustration_color` | `auto` (défaut, suit le thème) \| `white` \| `grey` \| `black` \| `red` (rouge foncé). Ne change que la carrosserie, pas les couleurs d'état. Un dessin fait d'après un vrai produit (console, boîtier de streaming, imprimante, litière…) garde ses vraies couleurs tant qu'aucune couleur n'est choisie ; son écran, la tuile de l'appli et ses pneus gardent les leurs. Les scènes autour d'un appareil (fosse de relevage, jardin, toit) et la lumière des lampes ne changent pas. |
| `language` | `auto` (défaut, suit Home Assistant) ou l'un des 17 codes : `en`, `fr`, `de`, `es`, `it`, `nl`, `pt`, `sv`, `no`, `da`, `pl`, `ru`, `zh`, `cs`, `hu`, `zh-Hant`, `tr`. `nb` et `nb-NO` donnent le norvégien. `zh` est le chinois simplifié ; `zh-Hant`, `zh-TW` et `zh-HK` donnent le chinois traditionnel. |
| `appliance_type` | `auto` (défaut) \| `washer` \| `dryer` \| `dishwasher` \| `oven` \| `microwave` \| `hood` \| `cooktop` \| `fridge` \| `kettle` \| `cooker` \| `coffee` \| `rice_cooker` \| `air_fryer` \| `pellet_grill` \| `water_heater` \| `instant_water_heater` \| `boiler` \| `thermostat` \| `heat_pump` \| `printer_3d` \| `filament_dryer` \| `pet_feeder` \| `pet_fountain` \| `iron` \| `toaster` \| `pellet_stove` \| `air_conditioner` \| `dehumidifier` \| `humidifier` \| `space_heater` \| `towel_warmer` \| `heated_blanket` \| `air_purifier` \| `fan` \| `ev_charger` \| `hair_dryer` \| `screen` \| `network` \| `robot` \| `pool_pump` \| `scale` \| `ups` \| `solar` \| `home_battery` \| `camera` \| `diffuser` \| `hrv` \| `lamp` \| `mailbox` \| `water_pump` \| `floor_heating` \| `spa` \| `sauna` \| `aquarium` \| `meter` \| `christmas_tree` \| `mobility` \| `irrigation` \| `litter_box` \| `detector` \| `speaker` \| `console` \| `streamer` \| `wind_sensor` \| `climate_sensor` \| `cover` \| `fingerbot` \| `valve` \| `drying_rack` \| `power_strip` \| `food_processor` \| `frozen_treat` \| `storage_tank` \| `fresh_water_station` \| `solar_thermal` \| `wood_stove` \| `gas_fireplace` \| `water_dispenser` \| `workshop_tool` \| `steamer` \| `canister_vacuum` \| `gas_cylinder` \| `bbq_thermometer` \| `smart_toilet` \| `foot_massager` \| `blood_pressure`. |
| `tap_action` | Ce que fait un appui sur la carte, dans les mots de Home Assistant : `more-info` (défaut : l'entité d'état, ou sur une carte sans elle ce qu'elle lit à sa place), `none`, `navigate`, `url`, `toggle`, `perform-action` ou `fire-dom-event`, celle qu'écoutent les cartes popup bâties sur browser_mod. Avec `confirmation: true`, un second appui est demandé dans les 3 secondes ; `controls_activation: confirm` le fait aussi pour `toggle` et `perform-action`. En YAML seulement. |
| `hold_action` | Ce que fait un appui long n'importe où sur la carte, hors boutons, lignes et curseurs : les mêmes actions que `tap_action`, ou un seul mot (`hold_action: toggle`). Rien sans réglage. |
| `illustration_tap_action` | Un appui sur le dessin seul, le reste de la carte gardant `tap_action` : `toggle` (une lampe allumée en la touchant), `more-info`, `none`, ou n'importe quelle action de Home Assistant. Sans lui, le dessin fait comme la carte. Avec `toggle`, le dessin répond comme les boutons, selon `controls_activation` : un appui, deux appuis ou un appui long. |
| `show_light_button` | `false` cache le bouton de la lumière en haut à gauche (four, hotte, imprimante 3D, pompe de piscine, diffuseur) ; la lumière reste visible sur le dessin. |
| `light_icon` / `light_icon_on` | L'icône du bouton de la lumière, et une autre quand elle est allumée (par défaut `mdi:lightbulb-outline` et `mdi:lightbulb-on`). `light_icon` seul vaut pour les deux. |
| `show_toggle` | `false` retire le bouton allumer / éteindre d'une lampe, pour une carte qu'on allume en touchant son dessin (`illustration_tap_action: toggle`). Sur un thermostat, `true` ajoute un bouton marche / arrêt entre le **−** et le **+** (absent par défaut) ; il rallume dans le dernier mode vu. |
| `toggle_entity` | Bouton marche/arrêt (`switch`, `button`, `script`, `input_boolean`, `fan`), mis en évidence quand c'est allumé. Sur tous les types, frigo compris, où c'est le seul bouton ; à associer à `controls_activation: confirm` pour un appareil qu'il ne faut pas couper par erreur. `hide_when_off: true` n'affiche que l'état quand il est éteint : *Éteint* quoi qu'ait dit l'entité d'état, sans programme, sans durée, sans barre ni alerte ; allumé, il masque aussi la barre vide entre deux cycles. `toggle_hide_when_off: true` masque le bouton tant que `state_entity` est éteint, pour un bouton qui ne règle qu'un appareil en marche (un interrupteur de vitesse à côté d'un module moteur). `toggle_icon` remplace son icône, et `toggle_icon_on` en met une autre quand c'est allumé. |
| `power_entity` / `power_on_threshold` / `power_icon` | Capteur de puissance. Avec un seuil, l'état en est déduit : *en marche* au-dessus, puis *terminé* en redescendant. Avec l'interrupteur d'une prise en `state_entity`, ou ce même capteur, il en est déduit sans seuil, avec celui du type (voir *Une prise connectée seule*). L'état d'une intégration garde la main. `power_icon` remplace `mdi:power-plug`. |
| `source` | `plug` \| `integration` : d'où la carte lit l'appareil. Sans lui, l'interrupteur d'une prise avec une mesure est une prise, tout le reste une intégration. L'éditeur d'une carte lue sur une prise ne montre que la prise, sa mesure et les capteurs à côté, et son interrupteur devient le bouton marche/arrêt ; `integration` évite qu'un interrupteur soit pris pour une prise. Pas pour un frigo ni un écran, qui lisent les deux ensemble. |
| `power_off_delay` | Nombre de minutes sous `power_on_threshold` avant que le cycle passe à *Terminé*, pour qu'une pause (un lave-vaisselle qui sèche, un lave-linge qui trempe) ne soit pas prise pour la fin. Seulement quand l'état vient de la prise : une intégration signale ses pauses elle-même. 0 par défaut, 20 sur un lave-vaisselle, qui sèche sans presque rien consommer. |
| `speed_power_max` | Une hotte, un purificateur ou un ventilateur sur une prise : sa puissance à la vitesse maximale, en watts. La vitesse se lit alors dans sa consommation : sous le tiers la première, sous les deux tiers la deuxième, au-delà la troisième. Le pourcentage ou le préréglage d'une entité ventilateur passe toujours avant. |
| `speed_power_custom` | Règle les deux paliers à la main, `speed_power_2` et `speed_power_3` : les watts à partir desquels le ventilateur est en deuxième et en troisième vitesse, quand les tiers ne conviennent pas. |
| `show_last_cycle` | Ajoute une ligne *Dernier cycle* entre deux cycles : sa durée et son heure de fin, lues dans l'historique de Home Assistant (sept jours de l'état, deux jours de la puissance d'une prise, pauses plus courtes que `power_off_delay` comprises). Appareils à cycle, bouilloire, fer à repasser, grille-pain et sèche-cheveux. Avec une `energy_entity` ou une `power_entity`, une ligne *Conso.* ajoute son énergie, son coût si `energy_price` est réglé (chaque partie au prix en vigueur à ce moment, pour un tarif en entité) et son eau avec `cycle_water_entity`. |
| `cycle_water_entity` | lave-linge, lave-vaisselle : un compteur d'eau qui ne fait que monter (L ou m³), ou celui que la machine remet à zéro à chaque cycle, pour l'eau du dernier cycle. |
| `estimate_remaining` / `typical_duration` | lave-linge, sèche-linge, lave-vaisselle qui ne donnent pas le temps restant, par exemple sur une prise connectée : `true` le calcule d'après les cycles des dix derniers jours, *≈ 58 min*, et remplit la barre de progression. Il faut deux cycles pour commencer ; ceux plus courts que le temps déjà écoulé sont écartés, seul le même programme compte quand `program_entity` est connue, et la ligne dit *Presque fini* au-delà du plus long. `typical_duration` donne à la place la durée habituelle d'un cycle, en minutes. Sur une prise avec des pauses, réglez `power_off_delay`. |
| `energy_entity` | Un compteur d'énergie (kWh ou Wh) affiché sur une ligne *Énergie*, comme la consommation d'une prise ou un compteur de services remis à zéro à chaque cycle. Tous les types sauf le solaire et la batterie domestique. |
| `energy_price` | Prix du kWh, en nombre (`0.2516`) ou en entité dont l'état est le prix : ajoute une ligne *Coût*, dans la devise de Home Assistant, et le coût du dernier cycle et de chaque période. |
| `energy_periods` | `[day, week, month]`, au choix : l'énergie consommée aujourd'hui, cette semaine et ce mois-ci, avec son coût, à la place de la valeur du compteur. Lue dans les statistiques de Home Assistant, de l'`energy_entity` ou, sans elle, de la `power_entity` : aucun compteur de services à créer. La semaine commence le jour réglé dans votre profil. |
| `show_elapsed` | Ajoute une ligne *Écoulé* pendant un cycle : depuis combien de temps il tourne, pauses retirées. Avec une prise, le début est lu dans l'historique de la puissance quand la carte s'ouvre en plein cycle. |
| `show_today` | Ajoute une ligne *Aujourd'hui* : combien de temps l'appareil a marché depuis minuit et combien de fois il a démarré, lu dans l'historique de sa prise (ou de son état sans prise). Utile sur une pompe, un chauffage, un chauffe-eau. |
| `show_history` / `history_entity` / `history_hours` / `history_periods` / `history_style` / `history_open` | `true` ajoute sous les lignes un bouton discret *Dernières 24 h* qui déplie la courbe d'une mesure, dans la couleur de l'état, avec son minimum, son maximum et un trou là où le capteur était indisponible. L'historique n'est lu qu'une fois déplié, puis gardé cinq minutes. Sans lui, `history_entity` est ce qui en dit le plus sur le type (la température d'un frigo, le débit descendant d'un appareil réseau, l'eau d'une piscine, la charge d'un onduleur, le poids d'une balance), sinon le compteur, sinon l'état quand c'est un nombre. `history_hours` : la période affichée d'abord, en heures, 24 par défaut (`168` pour une semaine, `720` pour un mois) ; dans l'éditeur, un menu sous *Afficher l'historique* liste les périodes proposées. Une fois déplié, des boutons changent de période : `history_periods` les liste (`24h, 7d, 30d` par défaut), jusqu'à un an : `h`, `j`, `sem`, `m` et `an` pour des heures, des jours, des semaines, des mois et un an, un nombre seul étant des heures ; une période non comprise est ignorée. L'éditeur propose les plus courantes en cases à cocher. Au-delà de deux jours, la courbe lit les statistiques de Home Assistant, gardées sans limite (l'historique brut pour un capteur qui n'en garde pas). Sur des périodes plus longues, un lave-linge, un sèche-linge ou un lave-vaisselle dessine une barre par jour (par semaine au-delà de quatre mois) : l'énergie consommée, avec, jusqu'à quinze jours, ses kilowattheures au-dessus, son jour et ses démarrages (`2×`) dessous, et le total en bas. Les démarrages viennent de l'historique brut, que l'enregistreur garde dix jours par défaut : un jour qu'il ne couvre pas montre un tiret, et le total dit combien de jours ils couvrent. `history_style: bars` donne ces barres à tout type ayant un `energy_entity` ou un `power_entity` (frigo, four, imprimante 3D…), avec les démarrages pour ceux qui tournent par cycles ; `curve` garde une courbe partout. `history_open: true` déplie l'historique dès le départ. Désactivé par défaut. |
| `program_entity` / `program_format` | Programme. `clean` (défaut) le rend lisible (`LaundryCare.Washer.Program.Auto40` devient *Auto 40*, `Rapid20Min` devient *Rapid 20 Min*), `raw` l'affiche tel quel. Avec un `select` sur un appareil à cycle, un appui sur la ligne entre deux cycles ouvre ses programmes pour en choisir un ; pendant un cycle, c'est de nouveau une simple ligne. |
| `active_program_entity` | Ce qui tourne en ce moment, pour les intégrations où `program_entity` ne dit que le programme sélectionné et se vide pendant un cycle (Home Connect, `homeconnect_local`). Lu en premier pendant un cycle, `program_entity` gardant son menu entre deux cycles. |
| `delay_entity` | appareils à cycle | Un départ différé qui décompte, en secondes, en minutes ou en heure de départ (le *StartInRelative* de Home Connect). Pendant le décompte l'appareil affiche *Départ différé*, une ligne *Départ dans* donne le temps restant et l'heure de départ, et la barre se remplit jusqu'au départ. Masqué à 0. |
| `delay_set_entity` | appareils à cycle | Le départ différé réglé depuis la carte entre deux cycles : un `number` en secondes, en minutes ou en heures selon son unité (le number *StartInRelative* de Home Connect), proposé heure par heure jusqu'à son maximum avec l'heure de départ, ou un `select` et ses propres options. Une ligne *Départ différé* les ouvre. Une entité `time` est l'heure de fin, comme chez Samsung : les 24 prochaines heures, de demi-heure en demi-heure, et *Aucun* tant qu'elle est inconnue. Home Assistant ne sait pas remettre une heure à inconnu, donc un départ différé s'annule sur l'appareil ou dans son application. Sur un lave-linge Samsung, choisissez l'entité `time` : son `number` compte les heures jusqu'à la fin du cycle, pas jusqu'au départ. |
| `remaining_time_entity` / `remaining_time_unit` | Temps restant, en `auto` (défaut, d'après l'unité de l'entité : s, min, h, ms, d, ou `1:02:03`), `seconds`, `minutes` ou `hours`, ou une heure de fin (`timestamp`). Il donne aussi la barre de progression : le temps écoulé depuis le début du cycle, pauses retirées, sur ce temps plus ce qui reste. Ouverte en plein cycle, la carte retrouve le début dans l'historique de l'état. |
| `remaining_time_hide_when_idle` | `true` n'affiche le temps restant qu'en marche, contre les heures de fin périmées (SmartThings). |
| `remaining_time_split` | `true` met l'heure de fin sur sa propre ligne, pour une carte étroite. |
| `progress_entity` | Capteur 0-100 qui remplace l'estimation tirée du temps restant. |
| `door_entity` / `door_open_state` / `door_invert` / `door_hide_in_list` / `door_corner` | Capteur de porte, état « ouverte » (par défaut `on` ou `open`, pour un capteur à liste comme Home Connect), inversion, et masquage de la ligne (la porte reste dessinée). `door_corner: true` affiche la porte en icône dans un coin du haut au lieu d'une ligne, verte fermée et orange ouverte. |
| `alerts_entity` | Entité dont chaque *attribut* à on, true ou active s'affiche en alerte. |
| `alerts_entities` | Jusqu'à 8 alertes, une entité chacune (sel, liquide de rinçage, i-Dos, filtres… de Home Connect), en `{ entity, label?, icon? }` ou en simple identifiant, affichées tant qu'elles sont à on, true, active, *present* ou *confirmed* : une seule sous son propre nom, plusieurs derrière leur nombre (voir *Entités d'alerte*). Un capteur dont la liste d'états contient un mot pour « rien » (`none`, `ok`), comme *Erreur d'impression* et *Raison du statut d'erreur* d'Elegoo, lève une alerte pour tout autre mot, affichée sous ce mot : *Fin de filament*, *Filament bloqué*, *Filament bientôt épuisé*, *Erreur de température*, *Pièce décollée du plateau*, ou le libellé de l'intégration. |
| `maintenance_entities` | Jusqu'à 20 pièces à entretenir (brosses, filtres, serpillières…), en identifiants ou en `{ entity, label?, icon?, time_entity?, reset_entity?, low?, life? }`, derrière un bouton *Entretien* (voir *Entretien et consommables*). |
| `maintenance_low` | La part, en %, sous laquelle une pièce s'affiche en rouge. Par défaut 10 ; orange jusqu'au double. |
| `connectivity_entity` / `connectivity_connected_state` | Connectivité, en icône wifi, et état « connecté » (défaut `on`). |
| `corner_entities` | Jusqu'à 4 interrupteurs ou boutons en icônes dans les coins du haut : à gauche, à droite, puis une deuxième paire dessous. En `{ entity, label?, icon? }` ou en simple identifiant. L'icône dit ce que fait chacun et s'il est enclenché (sécurité enfant, verrouillage automatique, verrou, interrupteur), et un appui le bascule. Un `button`, un `script`, une `scene` ou une `automation` est pressé, lancé ou déclenché, et son icône rebondit ; sans `icon`, elle vient de l'entité, de son type (redémarrage, mise à jour) ou de son domaine. Un `lock` ouvre seulement sa fiche : un appui par erreur ne déverrouille jamais rien. |
| `info_entities` | Jusqu'à 8 lignes `{ entity, icon?, label?, value_map?, hide_unit?, color_on?, color_off? }`, les suivantes sont ignorées, affichées sous les lignes que la carte lit d'elle-même. Un appui ouvre la fiche de l'entité, ce qui permet de réinitialiser un réservoir ou un filtre depuis la carte. Au-delà de 5 lignes, l'espacement se resserre. Les valeurs s'affichent comme dans Home Assistant, avec la précision d'affichage de l'entité. `value_map` renomme les valeurs brutes (voir plus bas), `hide_unit` masque l'unité. `color_on` et `color_off` colorent l'icône et la valeur quand l'entité est en marche ou à l'arrêt : un nom (`green`, `red`, `orange`, `amber`, `yellow`, `blue`, `purple`, `grey`, `primary`) ou `#rrggbb` (#174). |
| `info_state_color` | `false` laisse grises les icônes des `info_entities`. Par défaut, l'icône d'une entité en marche s'allume dans la couleur du thème : interrupteur ou lumière allumés, vanne ou volet ouverts, serrure déverrouillée, porte ouverte, quelqu'un à la maison, lecteur en lecture, aspirateur en nettoyage, alarme armée, climatisation en marche. La valeur d'un capteur n'est jamais colorée. |
| `lines_order` | L'ordre des lignes d'info, donné par leurs clés : `program`, `remaining`, `door`, celles que chaque type apporte (`level`, `last_feed`, `flow_return`, `nozzle`…) et, pour les lignes ajoutées, leur identifiant d'entité. L'éditeur visuel l'écrit tout seul au glisser. Les lignes non citées gardent leur place après celles qui le sont, et une ligne qui ne s'affiche pas est ignorée. |
| `hidden_lines` | Les lignes à ne jamais afficher, par les mêmes clés que `lines_order` (`lamp_brightness`, `today`, `power`...). Dans l'éditeur visuel, l'œil à côté de chaque ligne d'*Ordre des lignes*. |
| `start_entity` / `pause_entity` / `resume_entity` / `stop_entity` | Commandes, affichées seulement si configurées. Une commande est d'ordinaire un `button`, un `script` ou une `automation`, qui est déclenchée et non désactivée, et peut aussi être un `select` ou un `number` : `start_option` dit quelle option choisir (la carte la prend toute seule quand la liste n'en propose qu'une), `start_value` ce qu'il faut écrire. Idem pour les trois autres, en `pause_option`, `stop_value` et ainsi de suite. `start_icon` remplace l'icône du bouton, comme `pause_icon`, `resume_icon`, `stop_icon`, `toggle_icon` et `filter_reset_icon` : `mdi:play` se lit comme un programme qui démarre, ce que tout appui n'est pas. En YAML seulement. |

</details>

## Appareils

Une section par famille d'appareils : ses options, puis ses guides. Chaque partie s'ouvre d'un clic.

### Linge et vaisselle

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `washer_dryer` | lave-linge | `true` pour une machine qui lave puis sèche, sous forme de case sous le type d'appareil. Un nom qui le dit suffit ; `false` ramène le lave-linge ordinaire. |
| `phase_entity` / `phase_map` | lave-linge, sèche-linge, lave-vaisselle | L'étape du cycle, nommée sur la ligne d'état. Voir *Étapes du cycle* plus bas. |
| `iron_layout` | fer | `iron` (défaut, le fer seul) \| `generator` (le même fer sur le socle d'une centrale vapeur). |
| `iron_line_color` | fer | La couleur de la ligne le long du fer : `orange` (défaut) \| `blue` (bleu) \| `body` (la couleur de l'appareil). |
| `hair_dryer_layout` | sèche-cheveux | `pistol` (défaut, sèche-cheveux classique vu de profil) \| `ring` (sèche-cheveux en anneau vu de face) \| `straightener` (lisseur). |
| `straightener_ready_temperature` | lisseur | Température à partir de laquelle il est *Prêt*, en °C (150 par défaut). |
| `heat_threshold` | sèche-cheveux | Puissance à partir de laquelle il souffle de l'air chaud (300 W par défaut). En dessous, seul le ventilateur tourne. |
| `flame_entity` | cheminée au gaz | Son capteur de flamme. Il dit si le feu brûle ; sans lui, c'est l'interrupteur principal ou le thermostat (en chauffe). |
| `flame_height_entity` | cheminée au gaz | Le réglage de flamme, de 1 à 5 : une ligne *Hauteur de flamme*, et des flammes dessinées d'autant plus hautes. Un `number` se règle depuis la carte : un appui sur la ligne et on choisit la hauteur. |
| `fan_entity` / `light_entity` | cheminée au gaz | Son ventilateur (une ligne avec sa vitesse, l'air chaud qui sort de la grille, un bouton) et son éclairage (une ligne avec sa luminosité, le foyer éclairé par le haut, un bouton). Les deux marchent seuls, flamme ou pas. |
| `thermostat_entity` / `pilot_entity` | cheminée au gaz | Son thermostat (consigne et température de la pièce) et sa veilleuse (*Veilleuse* et une petite flamme bleue quand le feu est éteint). |
| `heat_threshold` / `spin_threshold` | lave-linge, lave-vaisselle, sèche-linge | Sur une prise seule : la puissance à partir de laquelle il chauffe (1000 W par défaut, 600 W sur un sèche-linge) et celle à partir de laquelle un lave-linge essore (200 W). En dessous, un lave-linge lave, un sèche-linge refroidit le linge, et un lave-vaisselle sous son seuil sèche. |
| `detergent_level_entity` / `softener_level_entity` | lave-linge | Les réservoirs de lessive et d'adoucissant, un niveau en % ou un capteur de niveau bas : une ligne, orange quand c'est bas. |
| `wash_temperature_entity` / `spin_speed_entity` | lave-linge | La température de lavage et la vitesse d'essorage, en lignes. |
| `left_on_after` | fer | Minutes allumé, en chauffe ou prêt, au bout desquelles la ligne d'état affiche *Resté allumé*, en rouge, la semelle brûle et la vapeur devient une fumée noire. Vide, cela n'arrive jamais. |

</details>

<details>
<summary><b>Phases du lave-vaisselle</b></summary>

Avec une `phase_entity`, `Drying` et `Ado Drying` remplacent le lavage par de la vapeur orange qui monte le long de la porte, plus haut pour `Ado Drying`. `Prewash`, `Mainwash` et `Rinsing` gardent l'animation de lavage. Ces valeurs sont reconnues d'office, comme `Pre Wash`, `Wash`, `Rinse` et `Dry`, et `phase_map` traduit les autres :

```yaml
appliance_type: dishwasher
state_entity: sensor.lave_vaisselle_etat
phase_entity: sensor.lave_vaisselle_phase
phase_map:
  Sechage: drying
```

Une valeur non reconnue laisse l'illustration en l'état, et la phase nomme aussi l'étape sur la ligne d'état (voir *Étapes du cycle*).

</details>

<details>
<summary><b>Fers à repasser</b></summary>

Rien ne relie un fer à Home Assistant, et c'est bien pourquoi il est sur une prise connectée. Son interrupteur dit si le fer est allumé, sa mesure s'il chauffe et à quelle puissance : la semelle rougit et la vapeur s'échappe par-dessous, un peu pour une faible puissance, un nuage à pleine puissance. Une fois à température, le thermostat coupe et la prise ne mesure plus rien : le fer est *Prêt*, chaud, deux filets de vapeur au-dessus. Sans interrupteur, une mesure seule affiche *À l'arrêt* sous le seuil.

Deux modèles sont dessinés. Le fer seul, d'après un fer à vapeur classique, et la centrale vapeur, d'après les centrales Calor, dont le fer repose sur la pente du réservoir et se soulève nez en l'air quand il chauffe, voyant allumé et vapeur qui court le long du tuyau. `iron_line_color` choisit la couleur de la ligne le long du fer : orange, bleue ou de la couleur de l'appareil.

`left_on_after` est la raison d'être de la prise. Passé ce nombre de minutes allumé, en chauffe ou prêt, la ligne d'état affiche *Resté allumé*, en rouge, de petites flammes lèchent la semelle et la vapeur devient une fumée noire :

```yaml
type: custom:ha-appliance-card
appliance_type: iron
iron_layout: generator
state_entity: switch.prise_fer
power_entity: sensor.prise_fer_puissance
power_on_threshold: 20
left_on_after: 30
```

La carte montre l'alerte ; éteindre le fer reste le travail d'une automatisation, sur la même entité.

</details>

<details>
<summary><b>Sèche-cheveux</b></summary>

Lu sur sa prise connectée : *Éteint* à `power_on_threshold` ou moins (10 W par défaut), *Air froid* quand seul le ventilateur tourne, *Air chaud* à partir de `heat_threshold` (300 W par défaut). L'air sort de l'embout, bleu à froid, orange à chaud, et plus fort en position haute (à partir de 1200 W). Sans mesure, son interrupteur dit seulement *Allumé* ou *Éteint*. Deux modèles : classique et en anneau.

```yaml
type: custom:ha-appliance-card
appliance_type: hair_dryer
hair_dryer_layout: ring
state_entity: switch.prise_seche_cheveux
power_entity: sensor.prise_seche_cheveux_puissance
```

Le lisseur est un troisième modèle (`hair_dryer_layout: straightener`, ou un nom comme *lisseur*, *straightener*, *flat iron*) : *En chauffe* tant que `temperature_entity` n'a pas atteint `straightener_ready_temperature` (150 °C par défaut), puis *Prêt* ; sans température, seulement *Allumé*. La chaleur monte des plaques, d'autant plus qu'elles sont chaudes. Une ligne *Allumé depuis* donne le temps écoulé, signalée au bout de 30 minutes.

```yaml
type: custom:ha-appliance-card
appliance_type: hair_dryer
hair_dryer_layout: straightener
state_entity: switch.lisseur
power_entity: sensor.lisseur_puissance
temperature_entity: sensor.lisseur_temperature
```

</details>

<details>
<summary><b>Étapes du cycle</b></summary>

Pendant qu'un lave-linge, un sèche-linge ou un lave-vaisselle tourne, la ligne d'état nomme l'étape où il en est au lieu d'*En cours* du début à la fin : *Prélavage*, *Trempage*, *Pesée*, *Remplissage*, *Lavage*, *Rinçage*, *Vidange*, *Essorage*, *Séchage*, *Refroidissement*, *Anti-froissage* ou *Vapeur*. Pendant l'essorage d'un lave-linge, le tambour se vide et le linge s'emballe. Une machine en pause, terminée ou en départ différé garde son mot, et le temps restant comme la barre de progression restent ceux du cycle entier.

Où se trouve l'étape dépend de l'intégration :

| Intégration | Où elle le dit | À configurer |
|---|---|---|
| LG ThinQ, Whirlpool, Midea | l'état lui-même (`rinsing`, `cycle_spinning`, `Dry`) | rien |
| Electrolux, AEG | `cyclePhase` (`Wash`, `Rinse`, `Spin`) | `phase_entity` |
| Miele, SmartThings | une entité de phase (`program_phase`, `job_state`) | `phase_entity` |
| hOn (Candy, Hoover, Haier) | une phase numérotée (`prPhase`) | `phase_entity` et `phase_map` |
| HomeWhiz (Beko, Grundig, Arçelik, Bauknecht) | son *Sub state* (`washer_substate_spin`, `dryer_message_cooling`) | `phase_entity` |
| Home Connect (Bosch, Siemens) | nulle part : l'état reste *Run* du début à la fin | rien à lire |

Un mot de l'entité de phase que la carte ne connaît pas s'affiche tel qu'il est écrit, sauf un message de HomeWhiz qui ne nomme pas d'étape (*Hello*, *Child lock*), qui laisse *En cours*. Une machine HomeWhiz dit aussi la fin du cycle dans ce message, en réclamant le linge ou en annonçant le programme terminé alors que son état revient à *On* : encore allumée, la carte affiche *Terminé*. `phase_map` traduit les codes, vers une des étapes ci-dessus ou vers vos propres mots, et `state_map` accepte aussi les étapes comme cibles :

```yaml
appliance_type: washer
state_entity: sensor.lave_linge_etat
phase_entity: sensor.lave_linge_phase
phase_map:
  4: rinsing
  5: spinning
  9: Anti-allergie
```

</details>

<details>
<summary><b>Lavantes-séchantes</b></summary>

Une lavante-séchante est un lave-linge avec `washer_dryer: true`, et non un type à part : l'option est une case sous le type d'appareil. Cochée, le tambour montre de l'eau pendant le lavage et du linge qui tourne dans l'air chaud pendant le séchage, d'après la même étape que la ligne d'état. Une machine dont le nom dit qu'elle lave et sèche est reconnue toute seule.

Le rinçage compte pour du lavage, puisqu'il y a encore de l'eau dans le tambour. Une étape que la carte ne sait pas lire laisse le dessin en l'état : un cycle qui finit sur un anti-froissage ou un refroidissement garde son linge au lieu de se remplir d'eau.

```yaml
appliance_type: washer
washer_dryer: true
state_entity: sensor.lavante_sechante_etat
phase_entity: sensor.lavante_sechante_phase
```

</details>

### Cuisine

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `target_temperature_entity` / `current_temperature_entity` | four, robot cuiseur, cuiseur à riz | Consigne et température réelle. Pendant la montée, la barre devient une jauge de préchauffage. |
| `power_level_entity` | micro-ondes, plaque | Niveau de puissance. Sur une plaque, il règle l'intensité du halo des foyers. |
| `fan_entity` | hotte | Vitesse : pourcentage ou preset d'un `fan`, ou `select`, `sensor` ou `number` ramené sur 1 à 3. Un clic sur la ligne ouvre l'entité pour la changer. |
| `hood_layout` | hotte | `pyramid` (défaut) \| `cube` (deux caissons de verre blanc de part et d'autre d'un bandeau inox, des points imprimés le long du bas, sous une cheminée inox). `illustration_color` change la couleur du verre. |
| `boost_entity` | hotte | Mode intensif, quand le preset ne le dit pas. |
| `filter_life_entity` / `filter_reset_entity` | hotte | Usure du filtre en barre, et bouton de remise à zéro. |
| `zones` / `zones_layout` / `zones_count` | plaque | Jusqu'à 6 foyers `{ level_entity, residual_heat_entity?, name? }`, niveau en chiffre ou en mot (`boost`), `H` pour la chaleur résiduelle. Disposition `2x1` \| `2x2` \| `3x2`, et nombre de foyers à dessiner sans entité (4 par défaut). |
| `child_lock_entity` | plaque | Cadenas sur l'illustration. |
| `fridge_layout` | frigo | `freezer_bottom` (défaut) \| `freezer_top` \| `side_by_side` \| `single` \| `wine` (porte vitrée et bouteilles, pour une cave à vin) \| `chest` (congélateur coffre) \| `drawers` (congélateur armoire à tiroirs transparents). Sur ces deux-là, la sonde du congélateur, ou celle du frigo, est sur l'écran, et le seuil d'alerte vaut -12 par défaut. |
| `fridge_temperature_entity` / `freezer_temperature_entity` / `fridge_max_temperature` / `temperature_hide_in_list` | frigo | Températures affichées sur les portes et dans la liste, lues sur un capteur ou sur la température actuelle d'une entité `climate`, `--°` si la sonde se tait (`temperature_hide_in_list` ne les laisse que sur les portes). Au-dessus du maximum (8 °C par défaut, 18 °C pour `wine`), l'état passe en *Température haute*. |
| `freezer_max_temperature` | frigo | La limite propre au congélateur, dans l'unité de son capteur : au-dessus, son écran et sa ligne passent au rouge et l'état indique *Température haute*. Aucune par défaut, l'air d'un congélateur se réchauffant à chaque dégivrage. Un congélateur `chest` ou `drawers` utilise `fridge_max_temperature`. |
| `door_entity` / `freezer_door_entity` | frigo | Chaque porte s'ouvre pour son propre capteur. |
| `ice_maker_entity` | frigo | Les glaçons tombent quand elle produit. |
| `power_entity` / `power_on_threshold` / `no_power_threshold` / `no_power_after` | frigo | Sans problème, l'état lit *Refroidissement* au seuil ou au-dessus et *En veille* en dessous : réglez le seuil entre la consommation de votre frigo au repos et en froid (10 W pour un frigo qui descend à 6 W en pause). Rester sous `no_power_threshold` (1 W par défaut, quel que soit le seuil de froid) plus de `no_power_after` minutes (30 par défaut) signale *Aucune consommation*, en orange : une longue pause du compresseur ressemble à ça. Compté depuis le dernier changement de la mesure : recharger la page ne le remet pas à zéro. |
| `plug_entity` | frigo | L'interrupteur de la prise connectée. Coupé, l'état passe tout de suite en *Débranché*. Débranché ou sans consommation, la lumière intérieure s'éteint. |
| `kettle_layout` | bouilloire | `classic` (défaut, une bouilloire de la couleur de l'appareil) \| `steel` (une bouilloire en inox à poignée noire). |
| `food_layout` | robot de cuisine | `tm6` (un Thermomix TM6 ou TM7, son écran tactile) \| `tm31` (un Thermomix TM31, son bouton et son écran LCD). Sans réglage, un nom qui dit TM31, TM21 ou TM3 donne `tm31`. |
| `thermomix_color` | robot de cuisine (`tm6`) | `white` (blanc, défaut) \| `black` (le TM6 Black Edition, noir mat, son bol inox). |
| `frozen_layout` | machine à glace et granité | `creami` (une Ninja CREAMi NC300) \| `creami_bar` (une NC302, sa barre de progression) \| `creami_deluxe` \| `creami_xl` \| `creami_swirl` \| `creami_scoop_swirl` \| `slushi` \| `slushi_duo`. Sans réglage, le nom le choisit (Slushi, Duo, Swirl, Scoop, Deluxe, XL, NC302), sinon `creami`. |
| `frozen_flavor` | machine à glace et granité | La couleur de la glace ou du granité : `vanilla` (défaut) \| `strawberry` \| `chocolate` \| `pistachio` \| `mango` \| `blue_raspberry`. |
| `water_dispenser_layout` | distributeur d'eau | `under_sink` (défaut, un frigogazéificateur sous l'évier avec sa bouteille de CO2 et son robinet trois voies) \| `column` (une fontaine à eau en colonne). Sans réglage, un nom qui dit colonne, cooler ou fontaine donne `column`. |
| `cooling_threshold` / `carbonation_threshold` | distributeur d'eau | Watts à partir desquels sa prise dit *Refroidit* (30 par défaut, le compresseur) et *Gazéifie* (150 par défaut, la pompe du gazéificateur en plus). |
| `dispensing_entity` / `dispense_mode_entity` / `refill_entity` | distributeur d'eau | Ce qu'une prise ne voit pas : l'eau qui coule (un capteur binaire, un interrupteur ou un débit au-dessus de 0), plate, fraîche ou gazeuse (un select ou un capteur, lu dans toutes les langues), et le réservoir qui se remplit. |
| `water_total_entity` / `co2_cylinder_entity` / `maintenance_entity` | distributeur d'eau | Lignes : l'eau distribuée, la bouteille de CO2 (un pourcentage, bas à partir de 15 %, ou un capteur qui dit bas ou vide) et l'entretien à faire. `filter_life_entity` ajoute le filtre, bas à partir de 10 %. Le moindre manque met une alerte sur le dessin. |
| `heat_threshold` | robot de cuisine | Puissance à partir de laquelle il cuit (600 W par défaut). En dessous, il mélange seulement. |
| `coffee_layout` | machine à café | `silver` (défaut, une machine à grains de la couleur de l'appareil, réservoir sur le côté) \| `black` (noire à façade chromée et écran rond). |
| `toaster_layout` | grille-pain | `two` (défaut, deux fentes) \| `four` (quatre fentes, deux leviers) \| `long` (une fente longue pour deux tranches bout à bout). |
| `zone_power` | plaque de cuisson | Sur une prise seule, ce que consomme un foyer à pleine puissance (1500 W par défaut) : la mesure est répartie sur autant de foyers qu'il en faut, chacun avec un niveau de 1 à 9. |
| `meat_probe_entity` / `meat_probe_target_entity` | four | La sonde à viande et sa cible, sur une ligne. |
| `speed_entity` | robot cuiseur | Vitesse du couteau, ramenée sur trois vitesses. |
| `state_entity` / `fryer_layout` | friteuse à air | Les mots de la friteuse, tels que Philips (HomeID et l'ancienne intégration HACS), Xiaomi et Cosori (VeSync) les donnent : *Préchauffage*, *Préchauffée*, *Cuisson*, *Secouer le panier*, *Panier sorti*, *En pause*, *Maintien au chaud*, *Terminé*, *Départ différé*. `fryer_layout` : `basket` (par défaut), `window` (panier à hublot) ou `dual` (double panier). |
| `basket_entity` / `shake_entity` / `basket2_state_entity` | friteuse à air | Le capteur du panier, allumé quand il est sorti (le tiroir Philips, la cuve Xiaomi), qui fait passer un cycle en *Panier sorti* ; le rappel pour secouer, qui fait passer la cuisson en *Secouer le panier* ; l'état du second panier d'une friteuse double, dessiné à part et nommé sur une ligne. |
| `water_entity` | machine à café | Réservoir : booléen Home Connect, ou niveau en % avec *vide* sous 10 %. |
| `beans_entity` / `tray_entity` / `descaling_entity` | machine à café | Grains vides, bac plein, détartrage à faire. Un réservoir ou des grains vides, ou un bac plein, encadrent cette partie du dessin et allument en orange un point de la façade. |
| `cups_entity` | machine à café | Nombre de tasses : un compte, un booléen ou un nom de boisson (*2 Espressi*). |
| `strength_entity` | machine à café | Force du café, en chiffre ou en mot. |

</details>

<details>
<summary><b>Grille-pain</b></summary>

Lu sur sa prise connectée, comme le fer : *En veille*, *Grillage* tant qu'il consomme, puis *Prêt* pendant cinq minutes une fois les tranches sorties. Pendant le grillage, les fentes rougeoient, la chaleur monte au-dessus et le levier est baissé. Trois modèles : deux fentes, quatre fentes et fente longue.

```yaml
type: custom:ha-appliance-card
appliance_type: toaster
toaster_layout: four
state_entity: switch.prise_grille_pain
power_entity: sensor.prise_grille_pain_puissance
power_on_threshold: 30
```

</details>

<details>
<summary><b>Friteuses à air</b></summary>

L'écran montre la température pendant la chauffe et le maintien au chaud, et le temps restant pendant la cuisson. La chaleur monte au-dessus et la jointure du panier rougeoie ; un panier sorti avance, un panier à secouer tremble. Derrière le hublot les frites sautent dans la chaleur, et sur une friteuse double chaque panier montre son propre état. Philips HomeID :

```yaml
type: custom:ha-appliance-card
state_entity: sensor.airfryer_status
fryer_layout: window
remaining_time_entity: sensor.airfryer_time_remaining
target_temperature_entity: sensor.airfryer_temperature
basket_entity: binary_sensor.airfryer_drawer
shake_entity: binary_sensor.airfryer_shake_reminder
```

Une entité qui porte le nom d'une friteuse (ou le `cook_status` de Cosori) est reconnue d'elle-même, et l'éditeur remplit le reste. Avec une simple prise connectée, elle affiche *Cuisson*, puis *Terminé*.

</details>

<details>
<summary><b>Barbecues et fumoirs à pellets</b></summary>

`appliance_type: pellet_grill`, en affichage seul (#101). Quatre formes, dessinées d'après les photos des fabricants : la température du grill s'affiche en grand sur la cuve (orange pendant la montée, verte à la consigne), le contrôleur montre la consigne, la sonde a son badge avec une jauge vers sa cible, la jointure du couvercle rougeoie pendant la chauffe, la fumée monte de l'arrière, plus dense en Super Smoke, et la fenêtre de la trémie montre les pellets restants.

```yaml
type: custom:ha-appliance-card
appliance_type: pellet_grill
state_entity: climate.traeger_climate
grill_state_entity: sensor.traeger_grill_state
pellet_level_entity: sensor.traeger_pellet_level
probe_entity: climate.traeger_probe_p0
probe_state_entity: sensor.traeger_probe_state_p0
probe_alarm_entity: binary_sensor.traeger_probe_alarm_p0
timer_end_entity: sensor.traeger_cook_timer_end
timer_complete_entity: binary_sensor.traeger_cook_timer_complete
error_entity: sensor.traeger_errors
super_smoke_entity: switch.traeger_smoke
keep_warm_entity: switch.traeger_keepwarm
```

| Option | Description |
|---|---|
| `state_entity` | L'entité `climate` du grill, ou son capteur d'état. |
| `large_temperature` | `false` retire la grande température et le badge de sonde : le contrôleur montre alors la température, comme sur le vrai grill. Activée par défaut. |
| `grill_state_entity` | Le capteur d'état quand `state_entity` est le `climate` : *En veille*, *Prêt*, *Allumage*, *Préchauffage*, *Cuisson*, *Refroidissement*, *Arrêt en cours*. Les mots des autres intégrations sont lus d'après ce qu'ils disent (`smoking`, `sear`, `cooling_down`, `flame_out`...). |
| `temperature_entity` / `target_temperature_entity` | La température et la consigne du grill quand elles ne sont pas sur `state_entity`. La consigne s'affiche pendant la chauffe et la cuisson. |
| `grill_layout` | `timberline` (sans cheminée), `drum` (cheminée, trémie à gauche, comme Pit Boss et Z Grills), `cart` (recteq), `vertical`. Sans cette option, choisi d'après le nom. |
| `probe_entity` | La sonde à viande, un `climate` (température et cible) ou un `sensor`. La ligne et le câble n'apparaissent que sonde branchée ; une valeur de 0 ou moins, ou au-dessus de 572, vaut absence de sonde. |
| `probe_target_entity` | La cible de la sonde quand `probe_entity` est un simple `sensor`. |
| `probe_2_entity` / `probe_2_target_entity` | Une seconde sonde. |
| `pellet_level_entity` | Les pellets restants, en %, ou un capteur binaire allumé quand la trémie est basse. À 15 % ou moins, la ligne et la fenêtre passent en rouge. |
| `probe_state_entity` / `probe_alarm_entity` | À température, l'état indique *Sonde à température* ; une sonde sortie de la viande est signalée sur sa ligne. |
| `timer_end_entity` | La fin du minuteur de cuisson : une date, un temps Unix, un `timer`, une horloge ou le temps restant. La ligne s'affiche pendant le décompte. |
| `timer_complete_entity` | *Minuteur terminé*, tant que le grill est allumé. |
| `error_entity` | Un capteur à `0` quand tout va bien, ou un capteur binaire. |
| `super_smoke_entity` / `keep_warm_entity` | Une ligne chacun tant que leur interrupteur est disponible. |

Une entité au nom de Traeger, Pit Boss, recteq, Camp Chef, Grilla, GMG, PiFire ou Z Grills est reconnue d'elle-même, et l'éditeur remplit le reste. Les états et les noms d'entités viennent du code de ces intégrations : Traeger (`sebirdman/hass_traeger`, `Traeger-WiFire`), Pit Boss (`ha-pitboss`, `homeassistant-pitboss`, `ha-prime-polaris`), Camp Chef (`ha-campchef`, `ha-camp-chef-connect`), Grilla (`ha-grilla`), recteq, GMG (`gmg-ha`) et PiFire. Seul un relevé Traeger vient d'un vrai grill.

Sur une prise connectée seule (`power_entity`, avec son interrupteur si elle en a un) : *En veille*, *Prêt* quand la prise est allumée sans rien tirer, *Allumage* au-dessus de 150 W, *Cuisson* à partir de 15 W. Un capteur de température ou une sonde peuvent s'y ajouter ; `power_on_threshold` fixe une autre limite.

</details>

### Chauffage, climatisation et air

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `state_entity` en `water_heater` | chauffe-eau | Son état est le mode (*Éco*, *Performance*…), affiché tel que Home Assistant le traduit. La chauffe vient alors de `heating_entity`, d'une prise ou de l'attribut `status` de MELCloud. |
| `heating_entity` / `hot_water_entity` | chaudière, pompe à chaleur | Indicateurs chauffage et eau chaude ; allumés tous les deux, l'eau chaude l'emporte. Une pompe à chaleur a aussi celui du rafraîchissement, plus bas. Sans eux, le mode vient de `state_entity` : codes `-H`, `=H`, `0H` (Nefit, Bosch) ou leur forme numérique `200`, `201`, `203`, le démarrage (`0U`, `0C`, `0L` ou `270`, `283`, `284`) se lisant *Allumage* et les attentes du brûleur (`0A`, `0Y`, `0E` ou `202`, `204`, `265`, `305`, `353`) *En attente* ; `CH`, `HW`, `No` ; ceux d'InComfort, ebusd, myVAILLANT et MELCloud ; ou *chauffage* et *eau chaude*. Indicateurs éteints mais flamme allumée, elle affiche *Brûleur allumé*. `state_map` accepte `space_heating`, `hot_water`, `starting`, `waiting` et `idle`. Avec seulement le brûleur en `power_entity`, la flamme s'allume sans dire pour quoi. |
| `state_entity` sur une pompe à chaleur | pompe à chaleur | Ce que fait la pompe : le `hvac_action` d'une entité `climate` (chauffage, refroidissement, dégivrage, repos), l'attribut `status` de MELCloud (`heat_water`, `heat_zones`, `cool`, `defrost`, `standby`, `legionella`) ou un capteur en toutes lettres (*chauffage*, *eau chaude*, *refroidissement*, *dégivrage*, en 14 langues). L'activité du compresseur d'EMS-ESP (`sensor.boiler_hpactivity`, Bosch, Buderus, Junkers, Nefit) se lit dans les onze langues d'EMS-ESP, sans `state_map`, et fait à elle seule de la carte une pompe à chaleur ; choisie dans l'éditeur, elle remplit les autres champs de la pompe d'après les noms courts d'EMS-ESP, qui ne changent pas avec la langue : `hptc1` pour le départ, `hptc0` le retour, `hpcompon` le compresseur, `hpcurrpower` ce qu'il consomme, `hppower` la chaleur qu'il donne, `pc0flow`, `fanspd` et `outdoortemp`. `curflowtemp` est écarté exprès : sur une pompe à chaleur, c'est la sonde du module chaudière, souvent dans un ballon tampon. L'état d'une entité `climate` ou `water_heater` est le mode que vous avez choisi, affiché tel quel quand l'entité ne dit rien de ce que fait la pompe. `state_map` accepte `space_heating`, `hot_water`, `cooling`, `defrost` et `idle`. Le ventilateur de l'unité extérieure tourne quand elle travaille et s'arrête pour dégivrer ; le ballon ou le radiateur chauffe selon le mode, et l'eau descend par le tuyau de départ et remonte par le retour, partie chaude et revenue plus froide quand la pompe chauffe, l'inverse quand elle rafraîchit. Avec un `power_entity`, un capteur qui nomme un mode passe avant la puissance, qui ne décide que si l'état ne dit rien ; une entité `climate` ne connaît que sa zone, la puissance dit donc toujours si la pompe tourne. Un dégivrage s'affiche toujours, quoi que disent les indicateurs et la puissance. |
| `cooling_entity` et les vannes | pompe à chaleur | Un indicateur de rafraîchissement, à côté de ceux du chauffage et de l'eau chaude. Un indicateur peut aussi être une vanne : la vanne 2 voies de HeishaMon lit *Heating* ou *Cooling* et sa vanne 3 voies *Room* ou *Tank*, quel que soit le champ où on les met. Le ballon passe d'abord, puis le rafraîchissement, puis le chauffage. Chacun peut aussi signaler un dégivrage. |
| `defrost_entity` | pompe à chaleur | Un contact de dégivrage, pour une pompe dont l'état ne le dit pas. |
| `outdoor_temperature_entity` / `heat_output_entity` / `cop_entity` | pompe à chaleur | Température extérieure, chaleur produite et COP, dans la liste. Sans entité COP, la carte divise la chaleur produite par `power_entity` dès que les deux sont en W ou en kW. |
| `cooling_power_entity` / `cooling_output_entity` / `hot_water_power_entity` / `hot_water_output_entity` | pompe à chaleur | Ce que la pompe consomme et produit en rafraîchissement et pour le ballon, pour les intégrations qui mesurent chaque circuit à part (HeishaMon). La carte lit la paire du circuit qu'indiquent les indicateurs, même à l'arrêt, et celle du chauffage sinon. En rafraîchissement, la ligne devient *Froid produit* et le rapport calculé *EER*. |
| `heating_energy_entity` / `cooling_energy_entity` / `hot_water_energy_entity` | pompe à chaleur | Ce que chaque circuit a consommé, en kWh (un compteur du jour ou total). La ligne du circuit en cours est affichée. Dans l'éditeur, les champs de puissance de la pompe à chaleur ne proposent que des capteurs en W ou kW, et ceux-ci que des capteurs en kWh, l'entité déjà choisie mise à part ; `power_entity` se lit *Puissance en chauffage*. Un capteur en kWh mis dans `power_entity` se lit *Énergie*. |
| `return_temperature_entity` | pompe à chaleur | L'eau qui revient. Départ et retour partagent alors une seule ligne, *42 °C → 36 °C*, et la carte calcule l'écart (Delta T) toute seule comme elle calcule le COP, en kelvin comme l'écrit le métier (les °F restent en °F), toujours avec un dixième puisqu'une pompe à chaleur travaille sur quelques degrés. Pris comme une distance, donc positif même quand la pompe rafraîchit. |
| `water_flow_entity` | pompe à chaleur | Débit d'eau, dans l'unité de l'entité. |
| `compressor_entity` | pompe à chaleur | Fréquence en hertz, ou un contact tout ou rien lu *En marche* et *Éteint*. Un compresseur à l'arrêt arrête le ventilateur du dessin et met les indicateurs *En veille* : la pompe ne fait plus que brasser de l'eau, quel que soit le sens des vannes. En marche, il fait passer un état en veille à *En marche*. |
| `fan_speed_entity` | pompe à chaleur | Vitesse du ventilateur, dans l'unité de l'entité. |
| `no_hot_water` | pompe à chaleur | `true` retire le ballon du dessin, pour une installation qui ne fait pas d'eau chaude sanitaire. Ce qui reste se recentre. |
| `underfloor_heating` | pompe à chaleur | `true` dessine un plancher chauffant à la place du radiateur, ce qui est le cas de la plupart des installations air-eau : la dalle vue de biais avec son tuyau en serpentin, et la chaleur qui s'en échappe quand elle chauffe. Elle passe au bleu quand la pompe rafraîchit. |
| `thermostat_entity` / `thermostat_layout` | chaudière | Le thermostat d'ambiance de la chaudière, une entité `climate` : il est dessiné au mur à côté de la chaudière, le haut aligné sur le sien, avec l'ambiante et la consigne à l'écran et une flamme quand il demande la chauffe, et la ligne *Ambiante 19,5 °C → 21 °C* s'ajoute. `thermostat_layout` choisit son dessin, `square`, `round` ou `glass` ; par défaut, le nom du thermostat décide (un Nest est rond, un ecobee en verre noir). |
| `state_entity` d'un thermostat | thermostat | Une entité `climate`. Sa consigne a un bouton **−** et un bouton **+**, d'un `target_temp_step` à la fois (0,5° par défaut) entre son `min_temp` et son `max_temp`, ou le `number` de `target_temperature_entity` ; aucun quand il est éteint ou tient une plage. Ses presets s'ouvrent en menu depuis la ligne *Mode*. `show_controls: false` masque les boutons. |
| `thermostat_layout` | thermostat | `square` (un carré blanc à écran sombre : Netatmo, tado, Bosch CT100, Homematic IP) \| `round` (un anneau d'acier autour d'un verre noir qui devient orange en chauffe : Nest, Honeywell) \| `glass` (verre noir avec une barre lumineuse : ecobee, Bosch CT200) \| `valve` (une vanne de radiateur vue de près : Sonoff, Aqara, Tuya, Danfoss, Fritz!). Par défaut, le nom décide, et une entité climate qui donne son ouverture est une vanne. |
| `thermostat_gauge` | thermostat | `true` dessine une jauge fine en couleur autour de l'écran du thermostat rond, du bleu en bas de sa plage au rouge en haut (`min_temp` à `max_temp`, sinon 5 à 30), allumée jusqu'à la consigne, l'ambiante en point blanc. En chauffe, l'écran reste sombre et la partie entre l'ambiante et la consigne pulse. Modèle rond seulement, désactivée par défaut. Pour le dessiner plus grand, `illustration_size` (jusqu'à `1.6`). |
| `boiler_layout` | chaudière | `wall` (défaut, une chaudière murale blanche avec son manomètre et son écran) \| `window` (une chaudière dont on voit le brûleur par un hublot). |
| `towel_warmer_layout` | sèche-serviettes | `ladder` (défaut, des barreaux ronds entre deux montants) \| `panel` (des lames plates anthracite sur un montant). |
| `diffuser_layout` | diffuseur | `drop` (une goutte en bois, Meross, Asakuki) \| `cone` \| `stone` (galet, Vitruvi, Govee) \| `flame` (un diffuseur effet flamme) \| `nebulizer` (verre sur socle en bois) \| `plugin` (un diffuseur liquide à prise, un anti-moustiques comme Relec ou Raid ; choisi par un nom avec moustique, mosquito, repellent, plug-in, gris par défaut). Sans réglage, le nom décide, sinon une goutte. Bois par défaut pour la goutte, la flamme et le nébuliseur, blanc pour les autres, ou `illustration_color`. |
| `light_entity` / `tank_empty_entity` | diffuseur | La lumière du diffuseur : sa couleur éclaire l'anneau et le sol. Un capteur de réservoir vide l'affiche *Réservoir vide*. Son `state_entity` est la brume : un interrupteur, un ventilateur (50 % ou moins = *Intermittent*), le select de Meross (`eco` = *Brume légère*, une brume plus faible ; `intermittent` ou `interval` = *Intermittent*) ou une entité humidificateur. Un select a un bouton qui passe d'un mode au suivant, un interrupteur ou un ventilateur un bouton marche/arrêt. |
| `hrv_layout` | VMC | `diagram` (les deux flux qui se croisent dans l'échangeur) \| `box` (un caisson Broan, Venmar ou VanEE en 3/4, ses quatre piquages dessus et un ventilateur qui tourne dans chaque piquage de sortie, choisi par défaut pour ces marques) \| `one_duct` (VMC murale à un seul conduit, Lunos eGO, Zehnder ComfoAir 70) \| `pair` (paire décentralisée traversant le mur, Lunos e2, Vents TwinFresh, qui s'inverse toutes les 70 s) \| `single` (une VMC simple flux dans les combles, ses bouches au plafond et sa sortie au-dessus du toit, l'air neuf entrant par les fenêtres) \| `single_box` (le même caisson d'extraction dessiné seul, ses gaines d'entrée et sa sortie) \| `single_basement` (le caisson dans la cave, sa colonne qui monte par les plafonds jusqu'à une bouche par étage et sa sortie à travers le mur de la cave, #87). Sans réglage, un nom qui dit simple flux, extract ou hygro donne une VMC simple flux. |
| `high_speed_entity` | VMC (single, single_box, single_basement) | Le switch de vitesse d'une VMC simple flux à deux vitesses : coupé c'est la *Petite vitesse*, allumé la *Grande vitesse*, le ventilateur tournant trois fois plus vite. Le `state_entity` reste sa marche et son arrêt. Mettez-le aussi en `toggle_entity` : le bouton montre alors la vitesse, `mdi:fan-speed-1` ou `mdi:fan-speed-2`, au lieu du signe marche/arrêt. |
| `hrv_floors` | VMC (single_basement) | Les étages au-dessus de la cave, de 1 à 3 (2 par défaut), chacun avec sa bouche au plafond et son entrée d'air à la fenêtre. |
| `zone_valves` | VMC (single_basement) | Jusqu'à quatre clapets de zone (`valve`, `cover`, `switch`, `input_boolean` ou `binary_sensor`), chacun `{entity, name, at}`. `at` le place : `riser` (sur la colonne près du caisson, il coupe tous les étages), `basement` (la branche de la cave) ou `floor_0`, `floor_1`, `floor_2` (la branche d'un étage, `floor_0` le rez-de-chaussée). Sans `at`, le premier va sur la colonne et le second sur la cave. Un clapet est ouvert sauf s'il dit fermé, éteint ou position 0 : fermé, son cercle passe au rouge et l'air derrière lui s'estompe. Une ligne *Clapets* les liste avec leur état. |
| `speed_entities` | VMC | Une entité par vitesse, dans l'ordre (`input_boolean`, `switch` ou `light`), pour une VMC pilotée par ses relais (#78). La vitesse est celle dont l'entité est allumée : l'état dit *Vitesse 2*, une ligne *2 / 3*, et les ventilateurs tournent plus vite à chaque vitesse. Un bouton *Vitesse* ouvre un menu des vitesses qui allume celle choisie et rien d'autre, laissant les autres aux automatisations de la VMC. Une VMC dont le `state_entity` est un select de modes ou un ventilateur à préréglages garde son menu *Mode*, la vitesse affichée en ligne. |
| `outdoor_temperature_entity` / `supply_temperature_entity` / `extract_temperature_entity` / `exhaust_temperature_entity` | VMC | Les quatre températures, dessinées au bout des gaines. |
| `bypass_entity` | VMC | Le bypass : un interrupteur ou un capteur binaire actif, une ouverture en %, ou l'état de l'échangeur de Vallox, dont *Defrosting* affiche *Dégivrage*. |
| `airflow_entity` / `filter_life_entity` / `filter_life_full` | VMC | Le débit et le filtre, en jours ou en %, en lignes, et l'usure du filtre en barre : son pourcentage, ou ses jours sur `filter_life_full` (90 par défaut), les jours étant alors écrits sur la barre et non sur une ligne à part. À 7 jours ou 10 % (ou `filter_due_below`), *Filtre à changer*. Le `state_entity` est l'entité ventilateur, climat ou select de la VMC : sa vitesse, ses préréglages *Boost* et *Absence*. |
| `state_entity` (modes) | VMC | Un select de modes, ou un ventilateur à préréglages, a un bouton *Mode* qui ouvre la liste des modes dans la carte. VMC Broan et Venmar en ESPHome ([broan_erv_uart](https://github.com/nspitko/broan_erv_uart)) : `recirculate` affiche *Recirculation* (les volets extérieurs se ferment, l'air de la maison tourne dans l'appareil), `humidity` *Contrôle d'humidité*, `int` *Intermittent* (et *Intermittent, en pause* quand les deux ventilateurs sont à l'arrêt), `turbo` et `max` *Boost*. |
| `supply_fan_entity` / `exhaust_fan_entity` / `fan_max_rpm` / `exhaust_fan_max_rpm` | VMC | La vitesse de chaque ventilateur en tr/min : chacun tourne à la vitesse de son moteur, jusqu'à `fan_max_rpm` (2000 par défaut) au soufflage et `exhaust_fan_max_rpm` (la même par défaut) à l'extraction, et sa ligne donne ses tr/min et son débit (`airflow_entity` au soufflage, `exhaust_airflow_entity` à l'extraction). |
| `fan_speed_entity` | VMC | La vitesse en %, quand l'appareil la tient dans un number à part. Un number réglé à la main n'apparaît qu'en *Manuel*, en curseur sous les lignes. |
| `current_humidity_entity` / `target_humidity_entity` / `humidity_control_entity` | VMC | L'humidité et sa consigne, en ligne et sur le dessin pendant le contrôle d'humidité. L'interrupteur du contrôle d'humidité affiche *Contrôle d'humidité* et a son bouton. |
| `active_mode_entity` | VMC | Le mode dans lequel l'appareil tourne, quand il diffère de celui demandé (une VMC double flux en mode intelligent choisit le sien). L'état et le dessin le suivent, une ligne *Mode* donne celui demandé, et le menu des modes garde celui demandé coché. |
| `floor_layout` | plancher chauffant | `water` (défaut, collecteur au mur et serpentin sous le carrelage) \| `electric` (câble chauffant sur sa trame). |
| `cooling_entity` | plancher chauffant | Un plancher à eau qui rafraîchit aussi : *Refroidissement* vient du `hvac_action` d'une entité `climate`, ou de cet interrupteur, binary_sensor ou select (allumé, ou un état qui dit froid). L'eau froide circule alors dans un serpentin bleu, le sol et l'air au-dessus passent en bleu et le thermostat affiche un flocon. Une ligne *Mode* dit *Chauffage* ou *Refroidissement*, et le bascule si c'est un `switch` ou un `input_boolean`. Une entité `climate` dont les `hvac_modes` contiennent `cool` a la même ligne, en menu de ses modes. |
| `heater_mode_entity` / `showers_entity` | chauffe-eau | Le mode de chauffe (éco, boost...) et les douches disponibles, en lignes. |
| `pilot_mode_entity` / `window_entity` | radiateur, sèche-serviettes | Le mode du fil pilote, et un contact de fenêtre : *Ouverte* en orange. La ligne du mode ouvre un menu pour le changer : les options d'un `select` (*comfort*, *eco*, *anti-freeze*, *stop*, *comfort -1*, *comfort -2* du NodOn) ou les presets d'une entité `climate`. Un `select` ou un `climate` en entité d'état a la même ligne. Sur un NodOn, c'est le mode qui dit *Éteint*, pas son switch, qui reste allumé. |
| `state_entity` / `phase_entity` | poêle | La phase du feu : *Éteint*, *Allumage*, *En chauffe*, *Modulation*, *Veille éco*, *Refroidissement*, *Nettoyage* ou *Alarme*. Lue sur un capteur de statut dans `phase_entity` (les clés de Palazzetti, l'Agua IOT de Micronova dans la langue du poêle, Edilkamin, Rika, Duepi), et sinon sur le `hvac_action` d'une entité `climate`, où *idle* est la veille éco. `state_map` accepte les huit phases : `off`, `ignition`, `burning`, `modulating`, `eco`, `cooling`, `cleaning` et `alarm`. |
| `current_temperature_entity` / `target_temperature_entity` | poêle | La pièce et la consigne, en *20 °C → 21 °C* tant que le poêle y travaille. Une entité `climate` dans `state_entity` donne les deux d'elle-même. |
| `power_level_entity` / `flue_temperature_entity` / `fan_speed_entity` | poêle | Le palier de puissance, en *4 / 5* quand l'entité connaît sa plage, et sur l'écran du poêle quand il chauffe ; la température des fumées ; la ventilation, en pourcentage pour une entité `fan`. |
| `level_entity` / `level_empty_below` / `level_max` | poêle | Les granulés de la trémie : un pourcentage, ou un contact allumé quand la réserve est atteinte (Agua IOT, Edilkamin). Un niveau en centimètres ou en kilos remplit la trémie une fois que `level_max` donne sa contenance. Vide, la trémie passe au rouge, et en alarme l'état se lit *Granulés épuisés*. |
| `error_entity` | poêle | L'alarme : un mot (*Échec d'allumage*), un compte ou un contact. Tout ce qui n'est pas *pas d'alarme*, quelle que soit la façon dont le poêle le dit, met le poêle en alarme, avec ses mots sur une ligne et son code (*AL05*) sur l'écran. |
| `state_entity` | climatiseur | Une entité `climate` : *Refroidissement*, *Chauffage*, *Déshumidification*, *Ventilation* ou *Auto* selon le mode, et d'après `hvac_action` *En veille* une fois la consigne atteinte, *Dégivrage* et *Préchauffage*. L'écran montre le symbole du mode et la consigne, les lignes la pièce, l'humidité et la ventilation. Sur une prise, *En cours* ou *Éteint*. `state_map` accepte `off`, `cool`, `heat`, `dry`, `fan`, `auto`, `idle` et `defrost`. |
| `vane_vertical_entity` / `vane_horizontal_entity` | climatiseur | Les volets, quand ils vivent dans des selects à eux (Panasonic, Midea) ; sinon le `swing_mode` et le `swing_horizontal_mode` de l'entité `climate`. Cinq positions de haut en bas et de gauche à droite, ou le balayage, dans les mots de chaque intégration. |
| `state_entity` | déshumidificateur | Une entité `humidifier` : *Déshumidification*, *Séchage du linge* quand son mode le dit (clothes_dry chez Midea), *En veille* une fois l'humidité atteinte, *Réservoir plein*. L'écran et une ligne donnent l'humidité et sa cible. Une entité `climate` convient aussi (midea_dehum d'ESPHome) : son `hvac_action` et son `preset_mode` disent la même chose. |
| `tank_entity` / `tank_full_above` / `current_humidity_entity` | déshumidificateur | Le réservoir, un contact allumé quand il est plein ou un niveau en pourcentage (plein à partir de `tank_full_above`, 100 par défaut), montré dans la fenêtre du bas ; un hygromètre pour un déshumidificateur sur prise. |
| `state_entity` | humidificateur | Une entité `humidifier` : *Humidification*, *En veille* quand son action dit l'humidité atteinte, *Éteint*. Un interrupteur ou une prise connectée conviennent aussi, en marche à partir de 5 W. La brume monte de la buse tant qu'il fonctionne. |
| `current_humidity_entity` / `target_humidity_entity` | humidificateur | Seulement s'ils sont à part de l'entité `humidifier`, qui donne les deux. L'humidité est sur son écran, et en ligne avec sa cible. |
| `mist_level_entity` | humidificateur | Le niveau de brume, sur son écran : plus le niveau monte, plus la brume est dense, haute et rapide. Un `number` a son curseur sur la carte (VeSync, Dreo), un select un menu sur sa ligne (level_1 à level_n chez Tuya). Sans lui, la brume suit un mode qui dit low, medium ou high (SwitchBot, Xiaomi). |
| `night_light_entity` | humidificateur | Une lumière douce au fond du réservoir, faible ou forte, même appareil éteint : un select (bright, dim, off), une lampe, un nombre ou un interrupteur. |
| `display_entity` | humidificateur | Son écran s'éteint quand cette entité est coupée : un interrupteur, ou un select ou une lampe pour sa luminosité (la LED chez Xiaomi). |
| `low_water_entity` / `water_level_entity` | humidificateur | *Ajouter de l'eau* : l'eau au fond du réservoir, plus de brume, une goutte rouge qui clignote. Un niveau en pourcentage ou en mots (empty, low, medium, high, ou level_n chez Tuya) règle la hauteur de l'eau ; à 5 % ou vide, il dit la même chose. |
| `tank_lifted_entity` | humidificateur | *Réservoir retiré* : le réservoir se soulève de son socle avec une alerte, et l'emporte sur le reste. Un capteur de problème est actif une fois retiré (VeSync), un capteur de connectivité tant qu'il est en place (Xiaomi) : la carte lit les deux. |
| `state_entity` / `heater_layout` | petit chauffage | Une entité `climate` : *Chauffage*, *En veille* une fois la consigne atteinte, *Ventilation*. `heater_layout` : `fan` (radiateur soufflant, par défaut), `oil` (bain d'huile) ou un chauffage mural sur fil pilote : `convector` (convecteur, ses grilles sur le dessus), `radiant` (panneau rayonnant, sa façade à alvéoles qui rougeoie), `inertia` (radiateur à inertie, sa façade lisse qui chauffe en entier) ou `vertical` (le même, debout). Un chauffage mural lit son mode (*Confort*, *Éco*, *Hors-gel*, *Éteint*, *Boost*) dans un `select` ou un `input_select` en entité d'état (un Shelly, un NodOn), dans `pilot_mode_entity` ou dans le preset d'une entité `climate`, et affiche son symbole sur le boîtier de commande ; ses grilles rougeoient et la chaleur monte pendant qu'il chauffe, ce que dit son compteur (`power_entity`) ou son `hvac_action`. Un `select` en état, ou un nom qui dit convecteur, en fait un convecteur tout seul ; un nom qui dit inertie ou rayonnant choisit ceux-là. |
| `state_entity` | sèche-serviettes | Le mode du fil pilote : *Confort*, *Éco*, *Hors-gel*, *Boost*, *Séchage*, lu sur le preset d'une entité `climate` (Heatzy, Atlantic) ou sur un select (NodOn). |
| `current_temperature_entity` / `target_temperature_entity` | petit chauffage, sèche-serviettes | La pièce et la consigne, quand une entité `climate` ne les porte pas. |
| `fan_speed_entity` / `purifier_entity` / `outdoor_temperature_entity` / `defrost_entity` | climatiseur | La ventilation quand l'entité `climate` ne la porte pas ; le purificateur (nanoe, plasma), allumé sur l'unité ; la température extérieure ; un contact de dégivrage. |
| `state_entity` | purificateur | Une entité `fan` : *Purification*, *Auto*, *Mode nuit*, *Chauffage* ou *Éteint*, d'après son état et son `preset_mode`, dans les mots de chaque intégration (*sleep*, *night*, *Silent*, *Quiet*...). Une entité `climate` (un Dyson Hot+Cool), un `select` qui nomme le mode (LG, Haier, Midea) ou une prise conviennent aussi. `state_map` accepte `off`, `run`, `night` et `heat`. |
| `purifier_layout` | purificateur | `cylinder` (défaut, l'air sort par le dessus) \| `box` (un boîtier carré, ventilateur sur le dessus) \| `ring` (une tour purificatrice Dyson) \| `ring_heat` (un Dyson Hot+Cool) \| `ring_humidify` (un Dyson Humidify+Cool, avec son réservoir) \| `ring_desk` (un ventilateur de bureau rond) \| `ring_heater` (un chauffage soufflant sans filtre, comme l'AM09) \| `ring_tower` (un ventilateur colonne fin, comme l'AM07) \| `cone` (un Purifier Big+Quiet) \| `dome` (un Pure Cool Me). Un Dyson choisit sa forme d'après son modèle ou son nom. Le tambour est doré sur les modèles Formaldehyde et De-NOx, argenté sur les autres. L'anneau souffle devant lui, pivote en oscillation aussi loin que son `oscillation_span`, et aspire l'air vers son centre en souffle arrière (`direction: reverse`). Un Humidify+Cool ne pivote pas : son air part à gauche puis à droite. En Auto avec un air propre, le ventilateur s'arrête (*Auto · en veille*), et une minuterie s'affiche en *Arrêt dans 25 min*. |
| `air_quality_entity` | purificateur | La qualité de l'air sur une jauge à quatre niveaux (*Bonne*, *Moyenne*, *Mauvaise*, *Très mauvaise*) et une ligne : PM2.5 en µg/m³ (12, 35 et 55), un AQI américain (50, 100, 150), l'indice d'allergènes Philips de 1 à 12, ou les mots de VeSync, Winix, Coway, Dyson, IKEA, SmartThings, Matter et tuya-local. Une échelle que la carte ne sait pas placer n'allume aucun niveau. |
| `display_entity` | purificateur | Un écran facultatif qui affiche la valeur de cette entité, un PM2.5 ou une température : en façade du cylindre et du boîtier, sur l'écran rond d'un Dyson, dessiné plus grand que nature pour rester lisible. |
| `humidifier_entity` / `deep_clean_entity` | purificateur | Un Dyson Humidify+Cool : l'entité `humidifier` donne l'état d'humidification, les bulles du réservoir et la consigne d'humidité, le capteur les heures restantes avant le nettoyage en profondeur. `low_water_entity`, `tank_lifted_entity` et `water_level_entity` s'y appliquent aussi. |
| `filter_life_entity` / `filter2_life_entity` / `filter_reset_entity` | purificateur | Ses filtres, une ligne chacun : un seul, ou deux comme le filtre HEPA et le filtre à charbon d'un Dyson, nommés *Filtre HEPA* et *Filtre à charbon* d'après leurs entités (*Filtre* et *Filtre 2* sinon). Un pourcentage est la durée de vie restante (l'usure quand l'entité parle d'usage) et passe au rouge à 15 % ou moins ; des heures ou des jours s'affichent tels quels. Le bouton de remise à zéro est un bouton, un interrupteur ou un script. Trouvés seuls sur l'appareil du purificateur.
| `night_mode_entity` / `heater_entity` | purificateur, ventilateur | Le mode nuit quand c'est un interrupteur à part (Dyson, Duux) ; le chauffage, d'après le `hvac_action` d'une entité `climate`, un interrupteur ou un select. La nuit atténue et ralentit l'air, la chaleur le rend orange, les deux ensemble donnent un orange atténué. |
| `fan_layout` | ventilateur | `stand` (défaut, sur pied) \| `table` \| `ceiling` (plafond, par défaut pour un ventilateur nommé d'après le plafond). |
| `oscillating` | ventilateur | `true` pour un ventilateur sur prise qui oscille : la tête tourne et l'air la suit. Une entité `fan` qui donne `oscillating` fait foi à la place. |
| `light_entity` / `wood_blades` / `fan_direction_inverted` | ventilateur de plafond | La lumière du ventilateur, dessinée en globe sous le moteur qui s'allume (sans lumière, pas de globe) ; des pales en bois ; été et hiver inversés, pour un ventilateur dont `direction: forward` veut dire hiver. L'été aspire l'air vers le haut, l'hiver renvoie vers le sol l'air chaud du plafond, en orange. |

</details>

<details>
<summary><b>Thermostats et vannes thermostatiques</b></summary>

Toute entité `climate` qui chauffe : un thermostat mural, une vanne de radiateur, le circuit de chauffage d'une chaudière (le `climate.hc1` de Bosch), quelle que soit l'intégration (Netatmo, Nest, ecobee, tado, Honeywell, Hive, Zigbee, Matter…). L'état affiche *Chauffage*, *Consigne atteinte*, *Éco*, *Absent*, *Hors-gel*, *Fenêtre ouverte* (Better Thermostat, Versatile Thermostat) ou *Éteint*, et la ligne *Ambiante 19,5 °C → 21 °C*. Une vanne dit aussi de combien elle est ouverte.

Quatre dessins, choisis par `thermostat_layout` ou par le nom : un carré blanc, un rond dont l'anneau d'acier devient orange en chauffe, un verre noir, et une vanne de radiateur vue de près, sa tête dépassant du radiateur, qui se réchauffe quand elle chauffe. Un thermostat ne produit pas de chaleur : seul le radiateur de la vanne en dégage.

```yaml
type: custom:ha-appliance-card
appliance_type: thermostat
state_entity: climate.vanne_chambre
thermostat_layout: valve
```

Sur une chaudière, `thermostat_entity` dessine son thermostat d'ambiance au mur à côté d'elle :

```yaml
type: custom:ha-appliance-card
appliance_type: boiler
state_entity: sensor.code_chaudiere
temperature_entity: sensor.temperature_depart
thermostat_entity: climate.hc1
```

</details>

<details>
<summary><b>Poêles à granulés</b></summary>

Un poêle en dit plus qu'allumé ou éteint : il s'allume, chauffe, module, se met en veille éco une fois la pièce chaude, refroidit et nettoie son brasier. La carte lit cette phase sur le statut du poêle et la dessine : la flamme derrière la vitre, l'air chaud au-dessus de la grille, la fumée au conduit à l'allumage, les cendres au nettoyage, les braises en veille. La trémie à côté de la porte montre les granulés qui restent.

Avec l'intégration de Home Assistant lui-même, Palazzetti :

```yaml
type: custom:ha-appliance-card
appliance_type: pellet_stove
state_entity: climate.poele
phase_entity: sensor.poele_status
power_level_entity: number.poele_combustion_power
level_entity: sensor.poele_pellet_level
level_max: 40
```

L'éditeur en remplit l'essentiel depuis les entités du poêle, aussi sur Agua IOT (Extraflame, Ravelli, MCZ, Piazzetta et une trentaine d'autres), Edilkamin, Rika et Duepi.

</details>

<details>
<summary><b>Climatiseurs</b></summary>

L'unité intérieure d'un split, avec le symbole du mode et la consigne sur son écran. L'air part aussi bas et aussi loin sur le côté que les volets le dirigent, plus vite avec la ventilation, et balaie avec eux ; en déshumidification l'eau remonte dans l'unité, au dégivrage le givre la recouvre. Panasonic Comfort Cloud :

```yaml
type: custom:ha-appliance-card
state_entity: climate.salon
vane_vertical_entity: select.salon_vertical_swing
vane_horizontal_entity: select.salon_horizontal_swing
purifier_entity: switch.salon_nanoe
outdoor_temperature_entity: sensor.salon_outside_temperature
```

Une entité `climate` qui sait refroidir est reconnue d'elle-même, et l'éditeur remplit le reste depuis les entités de l'unité.

</details>

<details>
<summary><b>Déshumidificateurs, humidificateurs, petits chauffages et sèche-serviettes</b></summary>

Un déshumidificateur montre l'humidité sur son écran et l'eau récupérée dans son réservoir ; un humidificateur fait l'inverse, sa brume bleue monte de la buse au niveau réglé, avec son eau, sa veilleuse et son écran dans le réservoir et sur le socle, et des curseurs pour sa cible et sa brume ; un radiateur soufflant rougeoie derrière sa grille, un bain d'huile chauffe ses ailettes ; un chauffage mural sur fil pilote (convecteur, panneau rayonnant, radiateur à inertie, debout ou non) affiche son mode sur son boîtier et ne rougeoie que quand il chauffe vraiment ; un sèche-serviettes montre le mode du fil pilote avec les symboles des radiateurs (soleil, lune, flocon). L'air chaud monte, l'air soufflé par un déshumidificateur ou un ventilateur va dans l'autre sens.

Les trois fonctionnent avec une simple prise connectée : au-dessus de `power_on_threshold` ils déshumidifient ou chauffent, en dessous ils sont en veille tant que la prise est allumée, et *Éteint* une fois coupée.

```yaml
type: custom:ha-appliance-card
appliance_type: space_heater
heater_layout: oil
state_entity: switch.radiateur_prise
power_entity: sensor.radiateur_prise_power
power_on_threshold: 30
```

</details>

<details>
<summary><b>Purificateurs d'air et ventilateurs</b></summary>

L'air que soufflent un purificateur ou un ventilateur est dessiné en lignes pointillées : bleues, orange quand il chauffe, atténuées et lentes la nuit. Plus il souffle, plus il y a de lignes : deux jusqu'à 40 %, trois jusqu'à 75 %, cinq au-delà, ou d'après le préréglage quand il n'y a pas de pourcentage (nuit, turbo, low, medium, high). Un purificateur porte aussi une jauge à quatre niveaux de la qualité de l'air, allumée dans sa couleur, et un écran facultatif.

Un ventilateur existe sur pied, de table ou de plafond. Son vent naturel souffle par vagues, les pales accélèrent puis ralentissent. Un ventilateur de plafond aspire l'air vers le haut en été et renvoie l'air chaud vers le sol en hiver, et sa lumière apparaît en globe sous le moteur.

```yaml
type: custom:ha-appliance-card
appliance_type: air_purifier
purifier_layout: ring
state_entity: fan.purificateur_salon
air_quality_entity: sensor.salon_pm2_5
display_entity: sensor.salon_temperature
heater_entity: climate.purificateur_salon
```

```yaml
type: custom:ha-appliance-card
appliance_type: fan
fan_layout: ceiling
state_entity: fan.plafond_chambre
light_entity: light.plafond_chambre
wood_blades: true
```

</details>

### Ballons tampons, circulateurs, solaire thermique et poêles à bois

<details>
<summary><b>Options</b></summary>

#### Chauffe-eau instantanés

Un chauffe-eau électrique sans réservoir (Stiebel Eltron DHE, Bosch Tronic, Clage...) est un `instant_water_heater`, ou se reconnaît à son nom (*chauffe-eau instantané*, *Durchlauferhitzer*, *tankless water heater*...). Il chauffe tant qu'un robinet est ouvert, et seulement là : un seul capteur de puissance suffit, y compris un compteur triphasé comme un Shelly 3EM. Au-dessus de 200 W (`power_on_threshold`), il est *En chauffe* : ses résistances rougeoient à travers le capot, l'eau court dans ses tuyaux et son écran donne la température, ou la puissance s'il n'y en a pas.

```yaml
type: custom:ha-appliance-card
appliance_type: instant_water_heater
state_entity: sensor.shelly3em_total_active_power
temperature_entity: sensor.chauffe_eau_sortie       # facultatif
target_temperature_entity: number.chauffe_eau       # facultatif
flow_entity: sensor.chauffe_eau_debit               # facultatif
```

`instant_heater_layout` : `display` (défaut, un écran et une molette), `dial` (une molette seule), `small` (le petit modèle pour lavabo).

#### Ballons tampons, circulateurs, solaire thermique et poêles à bois

Un ballon tampon (`storage_tank`) prend la couleur de ses couches, bleu à froid et rouge à chaud, avec une pastille par sonde à sa hauteur et sa charge au-dessus. Les sources à sa gauche (pompe à chaleur, chaudière, solaire, poêle) et les consommateurs à sa droite (circuits de chauffage, station d'eau fraîche) sont raccordés en rouge pour le départ et en bleu pour le retour, et l'eau y circule quand ils tournent. Une station d'eau fraîche (`fresh_water_station`) produit l'eau chaude à la demande à partir du ballon : le débit en grand sur son écran quand un robinet est ouvert, sa pompe qui tourne. Un circulateur de chauffage (`water_pump` avec `pump_layout: circulator`, un Grundfos ALPHA, un Wilo Stratos…) est posé sur son tuyau de départ aux couleurs de sa marque, sa puissance sur l'écran et sa roue qui tourne à la vitesse qu'il remonte ; un défaut ou une liaison perdue (*Pas de données*) s'affichent sur son écran. Des capteurs solaires thermiques (`solar_thermal`), plans ou à tubes sous vide, envoient leur chaleur à la station solaire et à sa pompe ; le givre les couvre sous 0 °C, la stagnation les fait onduler. Un poêle à bois (`wood_stove`) brûle, rougeoie ou reste froid selon sa température, avec un cadran sur son conduit et, avec un bouilleur, son départ, son retour et sa pompe.


| Option | Types | Description |
|---|---|---|
| `state_entity` | ballon tampon | Sa sonde du haut, ou sa seule sonde. |
| `temperature_entities` | ballon tampon | Une à cinq sondes, de haut en bas, chacune une pastille sur le ballon. Elles remplacent `state_entity` pour les couches. |
| `charge_entity` | ballon tampon | La charge calculée par son régulateur, en %. Sans elle, la carte la calcule à partir des couches entre `charge_min_temp` (30 par défaut, 0 %) et `charge_max_temp` (60, 100 %). |
| `charge_target_entity` | ballon tampon, chauffe-eau | La température à laquelle il est chauffé : un capteur, un nombre, ou la consigne d'une entité `climate` ou `water_heater`. Plein veut alors dire « à cette température », pour une consigne qui suit la météo. Remplace `charge_max_temp`. |
| `charge_min_temp` / `charge_max_temp` sur un chauffe-eau | chauffe-eau | Les températures auxquelles la cuve est dessinée froide et pleine d'eau chaude, 15 et 65 °C par défaut. |
| `show_charge` | ballon tampon | `false` pour un ballon qui ne fait que lisser le débit : plus de charge sur le dessin ni dans la liste, le libellé et la couleur viennent de `state_entity`. |
| `tank_volume` | ballon tampon | Son volume en litres, pour l'énergie stockée au-dessus de `charge_min_temp`, en kWh. |
| `sources` / `consumers` | ballon tampon | Jusqu'à six entités chacun, avec un `name` facultatif : un capteur binaire, un interrupteur, une pompe ou un statut. Une source en marche, c'est *En charge* ; sinon *Chargé* dès 80 %, *Partiellement chargé*, *Déchargé* sous 20 %. Tout sauf off, inactif, 0 ou équivalent compte comme en marche (*Warmwasser*, *heating*...). |
| `state_entity` | station d'eau fraîche | Son débit, en L/min : au-dessus de zéro, c'est *Puisage d'eau chaude*. Une pompe ou toute entité marche / arrêt convient aussi. |
| `temperature_entity` / `target_temperature_entity` | station d'eau fraîche | La température de sortie, sur son écran entre deux puisages, et sa consigne. |
| `primary_temperature_entity` / `cold_water_temperature_entity` | station d'eau fraîche | Le départ du ballon et l'eau froide. Un départ sous la consigne plus `supply_margin` (5 par défaut, en K ou °F), c'est *Départ trop froid*. |
| `pump_entity` / `pump_modulation_entity` | station d'eau fraîche, solaire thermique | La pompe primaire (en marche, c'est un puisage) et sa modulation en %. Sur le solaire thermique, une modulation sous 60 % fait tourner la pompe lentement. |
| `circulation_entity` / `circulation_mode_entity` | station d'eau fraîche | La pompe de bouclage, *Bouclage* quand elle tourne, et son mode ou programme en ligne. |
| `fault_entity` | station d'eau fraîche, solaire thermique, circulateur | Un capteur de problème : *En défaut* quand il est actif. Sur un circulateur, l'écran affiche E, son anneau clignote en rouge et la roue s'arrête. |
| `circulator_model` | circulateur | `grundfos` (rouge) \| `wilo` (vert) \| `dab` (bleu) \| `generic` (gris), la couleur de sa tête. Sans réglage, il est lu dans le nom : Grundfos, ALPHA ou MAGNA, Wilo, Stratos ou Yonos, DAB ou Evosta. |
| `power_entity` | circulateur | Sa puissance, en grand sur son écran. Il est en marche à partir de 2 W, sauf `power_on_threshold`. |
| `speed_entity` / `max_speed` | circulateur | Sa vitesse en tr/min, rapportée à `max_speed` (4500 par défaut) : la roue et l'anneau de LED tournent d'autant plus vite. Aussi en ligne. |
| `head_entity` / `flow_entity` / `voltage_entity` | circulateur | Sa hauteur manométrique, son débit et sa tension, en lignes. Une hauteur suffit à faire d'une pompe à eau un circulateur. |
| `control_mode_entity` | circulateur | Son mode de régulation (AUTOADAPT, pression proportionnelle ou constante, une vitesse), sous l'écran et en ligne. |
| `state_entity` | circulateur | Allumé alors que toutes ses valeurs ont disparu, c'est la liaison qui est coupée (Bluetooth, Modbus) : *Pas de données*, des tirets sur l'écran, plutôt qu'*Éteint*. |
| `state_entity` | solaire thermique | La pompe solaire : *En charge* quand elle tourne. |
| `collector_style` | solaire thermique | `flat` (défaut) \| `tubes`. Sans lui, *tube* ou *vacuum* dans le nom dessine des tubes. |
| `collector_temperature_entity` / `tank_temperature_entity` | solaire thermique | Les capteurs, sur l'écran de la station, et le ballon ; leur écart en ligne. Des capteurs à 0 °C ou moins, c'est *Gel*. |
| `stagnation_temp` / `collector_shutdown_entity` | solaire thermique | Des capteurs à cette température ou au-delà (120 °C par défaut), ou l'entité d'arrêt active, c'est *Stagnation*. |
| `tank_full_entity` | solaire thermique | Le ballon à son maximum : *Ballon plein* quand la pompe est à l'arrêt. |
| `heat_power_entity` / `today_entity` | solaire thermique | La chaleur apportée et la production du jour, en lignes. |
| `state_entity` | poêle à bois | Sa température, sur le poêle, le conduit ou l'eau. Un statut simplement actif, c'est un feu. |
| `burning_temp` / `embers_temp` | poêle à bois | *En feu* à partir de la première (120 par défaut), *Braises* à partir de la seconde (50), *Froid* en dessous. Sur l'eau, plutôt 50 et 30. Le cadran va jusqu'à 400 degrés, ou 100 quand `burning_temp` est sous 100. |
| `temperature_scale` | poêle à bois | Un facteur pour une valeur brute, `0.01` pour un automate qui envoie 2130 pour 21,3 °C. |
| `water_jacket` | poêle à bois | `true` dessine les tuyaux de départ et de retour à l'arrière. |
| `flow_temperature_entity` / `return_temperature_entity` | poêle à bois | Le circuit d'eau, et son écart. Au-dessus de `overheat_temp` (90 par défaut), le poêle est en *Surchauffe*. |
| `pump_entity` / `valve_entity` | poêle à bois | La pompe du circuit, signalée quand elle est arrêtée avec l'eau chaude, et la vanne mélangeuse, sa position en %. |
| `temperature_entity` / `last_fire_entity` | poêle à bois | La pièce, et le dernier feu à partir d'un horodatage. |

```yaml
type: custom:ha-appliance-card
appliance_type: water_pump
pump_layout: circulator
circulator_model: grundfos
state_entity: switch.pompe_chauffage
power_entity: sensor.alpha_power
speed_entity: sensor.alpha_speed
max_speed: 4500
head_entity: sensor.alpha_head
flow_entity: sensor.alpha_flow
control_mode_entity: select.alpha_control_mode
fault_entity: binary_sensor.alpha_fault
```

```yaml
type: custom:ha-appliance-card
appliance_type: storage_tank
state_entity: sensor.ballon_haut
temperature_entities:
  - sensor.ballon_haut
  - sensor.ballon_milieu
  - sensor.ballon_bas
tank_volume: 750
sources:
  - entity: sensor.pac_activite
    name: PAC
  - binary_sensor.pompe_solaire
consumers:
  - binary_sensor.pompe_circuit_chauffage
```

```yaml
type: custom:ha-appliance-card
appliance_type: wood_stove
state_entity: sensor.temperature_poele
temperature_scale: 0.01
burning_temp: 50
embers_temp: 30
water_jacket: true
flow_temperature_entity: sensor.poele_depart
return_temperature_entity: sensor.poele_retour
pump_entity: binary_sensor.pompe_poele
valve_entity: cover.vanne_poele
```

</details>

### Cheminées au gaz

<details>
<summary><b>Options</b></summary>

Une cheminée au gaz (`gas_fireplace`), IntelliFire ou autre, brûle derrière sa vitre, ses flammes aussi hautes que le réglage de flamme, bleues à la base. Son ventilateur, son éclairage et sa veilleuse marchent chacun de leur côté : le ventilateur souffle l'air chaud par la grille, l'éclairage réchauffe le foyer, la veilleuse garde une petite flamme bleue quand le feu est éteint. Une entité IntelliFire est reconnue à son nom et ses voisines sont remplies. Une température de pièce à 0 °C (32 °F), c'est IntelliFire qui dit que la télécommande n'a pas de sonde : la ligne n'est pas affichée.

```yaml
type: custom:ha-appliance-card
appliance_type: gas_fireplace
state_entity: switch.intellifire_flame
flame_entity: binary_sensor.intellifire_flame
flame_height_entity: number.intellifire_flame_control
fan_entity: fan.intellifire_fan
light_entity: light.intellifire_lights
thermostat_entity: climate.intellifire_thermostat
pilot_entity: switch.intellifire_pilot_light
```

</details>

### Piscine, pompes, spa, sauna et aquarium

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `water_temperature_entity` / `air_temperature_entity` | piscine | L'eau et l'air, affichés en lignes. L'eau peut être une entité `climate` (Pentair). |
| `ph_entity` / `redox_entity` | piscine | Le pH et le RedOx (ORP), affichés en lignes. |
| `filtration_time_entity` | piscine | La durée de filtration du jour, en heures, minutes ou secondes : *4h30*. |
| `pressure_entity` / `pressure_alert` | piscine | La pression du filtre : l'aiguille du manomètre la suit, et à `pressure_alert` (1,8 bar par défaut) ou plus, pompe en marche, c'est une *Erreur*. |
| `pool_mode_entity` | piscine | Le mode de la pompe (auto, manuel…), affiché en ligne. En `state_entity`, un mode ne dit que la pompe tourne que si un `power_entity` dépasse `power_on_threshold` (50 W par défaut). |
| `chlorine_pump_entity` / `chlorine_level_entity` | piscine | Une pompe doseuse de chlore, en option : son bidon et sa longue tubulure vers le tuyau de retour n'apparaissent que si elle est donnée, et des gouttes y descendent pendant l'injection. Son niveau, en %, remplit le bidon et passe en orange à 15 % ou moins. |
| `backwash_entity` / `frost_entity` | piscine | Un contre-lavage envoie l'eau sale à l'égout, le bassin ne bouge pas ; le hors-gel givre les tuyaux. Un état qui dit contre-lavage ou hors-gel fait de même. |
| `winter` / `winter_entity` | piscine, arrosage, spa, barbecue à pellets | Hivernage : coché, ou une entité allumée-éteinte (un `input_boolean` allumé pour l'hiver). Le bassin sous sa bâche, la neige sur la pompe et le filtre ; le spa sous sa couverture isolante ; le robinet purgé, le programmateur rentré, la neige sur la pelouse et les massifs ; le barbecue sous sa housse. La carte affiche *Hivernage* ; une pompe de piscine qui tourne pour le hors-gel le dit toujours. |
| `winter_invert` | piscine, arrosage, spa, barbecue à granulés | `true` quand `winter_entity` est allumée pendant la saison et éteinte en hivernage. |
| `winter_active` | piscine (bassin) | `true` pour un hivernage actif : ni bâche ni neige, le volet reste fermé (ou suit `cover_entity`), les spots et la douche fonctionnent. |
| `pool_alert_entity` | piscine | Tout ce qui doit déclencher l'*Erreur* : la pompe fume et l'aiguille du manomètre s'affole. |
| `light_entity` | piscine | Le projecteur du bassin : il éclaire la paroi du fond, et son interrupteur se met dans le coin de la carte. |
| `pool_layout` | piscine | `pump` (défaut, le filtre à sable et la pompe) \| `basin` (le bassin en 3/4 : ses spots sur la paroi du fond, son volet flottant et son rouleau, sa douche solaire, l'eau qui bouge quand la pompe tourne). |
| `spot_count` | piscine (bassin) | Les spots immergés, de 1 à 6 (3 par défaut). Ils prennent la couleur de `light_entity`, blanc sinon, et changent de couleur quand son effet est aléatoire ou arc-en-ciel. Volet fermé, leur lumière passe entre les lames. |
| `spot_random` | piscine (bassin) | `true` pour que les spots changent de couleur quoi que dise la lumière. |
| `uv_entity` | piscine (bassin) | L'indice UV, en ligne colorée selon l'échelle de l'OMS : vert sous 3, orange dès 6, rouge dès 8. |
| `cover_entity` | piscine (bassin) | Le volet flottant : un `cover` (sa position), un capteur binaire (allumé quand il est ouvert) ou un pourcentage d'ouverture. Les lames passent sous le rouleau quand il s'ouvre, et c'est une ligne : *Ouvert*, *Fermé*, *Ouvert à 40 %*, *Ouverture*. |
| `shower_entity` | piscine (bassin) | L'électrovanne de la douche solaire : la douche n'est dessinée sur la plage que si elle est donnée, l'eau coule quand elle est ouverte. Un appui sur sa ligne l'ouvre ou la ferme, en hivernage aussi (un `switch`, `valve`, `input_boolean` ou `light`). |
| `pool_heat_pump_entity` | pompe de piscine (bassin) | La pompe à chaleur de la piscine : un `switch` (un Shelly par exemple) ou une entité `climate`. Elle est dessinée en haut à gauche, loin de l'eau, son ventilateur tourne quand elle chauffe et son voyant est vert quand elle est en marche. Sa ligne dit *Marche* ou *Arrêt*, et un appui commande un `switch`. |
| `pool_heat_pump_side` | pompe de piscine (bassin) | Où se tient la PAC : `left` (défaut, au fond à gauche) ou `right` (sur la terrasse après l'enrouleur, élargie pour elle). |
| `cover_submerged` | pompe de piscine (bassin) | `true` quand l'enrouleur du volet est sous l'eau : pas de rouleau dessiné, seule sa fosse se devine sous l'eau au bout du bassin. |
| `ph_target_entity` / `redox_target_entity` | piscine | Les consignes, écrites après la valeur : *7,42 → 7,2*. Un appui sur la ligne ouvre la consigne pour la changer. |
| `ph_min` / `ph_max` / `redox_min` / `redox_max` | piscine | La plage où l'eau doit être, pH 7,0 à 7,6 et RedOx 650 à 750 mV par défaut : la valeur en vert dedans, en rouge dehors. Toujours avec le bassin, avec la pompe dès que l'une d'elles est donnée. |
| `pump_layout` | pompe à eau | `booster` (surpresseur sur son ballon, avec son contrôleur) \| `sump` (regard de relevage en coupe, son flotteur sur son câble) \| `circulator` (circulateur de chauffage, voir *Ballons tampons, circulateurs, solaire thermique et poêles à bois*) \| `pond` (bassin de jardin en coupe, façon Oase Aquarius : la pompe sur sa pierre au fond, son tube jusqu'au jet d'eau, le jet qui monte et retombe en ronds dans l'eau quand elle tourne). Sans réglage, un `level_entity`, un `high_level_entity` ou un nom qui dit relevage en fait une pompe de relevage ; un nom qui dit bassin, fontaine de jardin ou cascade (pond, Teich...) une pompe de bassin. Sur une prise connectée laissée allumée avec son `power_entity`, elle pompe au-dessus de `power_on_threshold`, attend en dessous, et affiche *Éteinte* dès que la prise est coupée, en rouge sur une pompe de relevage. Sans mesure de puissance, le switch est celui de la pompe et coupé veut seulement dire qu'elle attend. |
| `pressure_entity` | pompe à eau (surpresseur) | La pression, sur l'écran du contrôleur et en ligne. Sans elle, l'écran affiche la puissance de la prise. |
| `level_entity` / `level_max` | pompe à eau (relevage) | Le niveau d'eau, sur l'écran, en ligne et comme hauteur d'eau dans le regard : un pourcentage, ou une valeur sur `level_max`. À partir de 90 %, *Niveau haut*. |
| `high_level_entity` | pompe à eau (relevage) | Un flotteur ou une alarme de niveau haut : *Niveau haut*, le regard plein et un gyrophare qui clignote. |
| `target_temperature_entity` | sauna | La température à atteindre : à trois degrés près, le sauna est *Prêt*. Sans elle, la consigne du thermostat. |
| `bubbles_entity` | spa | Les bulles ou les jets : *Bulles*, l'eau qui bouillonne, et un bouton *Bulles* sur un interrupteur. `light_entity` éclaire l'eau. |
| `water_ph_entity` / `water_chlorine_entity` | spa, aquarium | Le pH de l'eau, et sur un spa son chlore, en lignes. |
| `aquarium_filter_entity` | aquarium | La pompe du filtre : *À l'arrêt* en orange. |

</details>

<details>
<summary><b>Pompes de piscine</b></summary>

Un filtre à sable avec sa vanne multivoies et son manomètre, la pompe et son préfiltre à couvercle transparent, les tuyaux et le bassin. Son `state_entity` est la pompe, un interrupteur ou un capteur binaire : *Filtration* quand elle tourne, avec l'eau qui circule dans les tuyaux, un jet dans le préfiltre et l'aiguille qui monte ; *Éteint* au repos. Avec une pompe à chlore, *Injection de chlore* pendant le dosage. Le *Contre-lavage* envoie l'eau sale à l'égout, le *Hors-gel* givre les tuyaux, et une alerte ou une pression trop haute est une *Erreur*. Le projecteur, l'eau, l'air, le pH, le RedOx, la durée de filtration du jour, la pression et le mode de la pompe sont chacun en option. Le compteur d'une prise connectée suffit à lui seul.

```yaml
type: custom:ha-appliance-card
appliance_type: pool_pump
state_entity: binary_sensor.pompe_piscine
light_entity: switch.projecteur_piscine
water_temperature_entity: sensor.piscine_temperature_eau
ph_entity: sensor.piscine_ph
redox_entity: sensor.piscine_redox
filtration_time_entity: sensor.piscine_filtration_aujourd_hui
chlorine_pump_entity: binary_sensor.piscine_pompe_chlore
```

Le bassin lui-même, `pool_layout: basin` : les spots éclairent l'eau la nuit, le volet s'enroule sur son rouleau, la douche coule quand son électrovanne est ouverte, et en hivernage (`winter_entity`) le volet reste fermé sous sa bâche avec de la neige dessus, la douche fermée. Le pH et le RedOx passent en vert ou en rouge selon leur plage.

```yaml
type: custom:ha-appliance-card
appliance_type: pool_pump
pool_layout: basin
state_entity: switch.pompe_piscine
light_entity: light.spots_piscine
spot_count: 4
cover_entity: cover.volet_piscine
shower_entity: valve.douche_piscine
ph_entity: sensor.piscine_ph
ph_target_entity: number.piscine_consigne_ph
redox_entity: sensor.piscine_redox
redox_target_entity: number.piscine_consigne_redox
winter_entity: input_boolean.piscine_hivernage
```

</details>

<details>
<summary><b>Pompes, plancher chauffant, spa, sauna, aquarium, compteur et sapin de Noël</b></summary>

Chacun se lit sur sa propre entité, l'action d'un thermostat ou la puissance d'une prise avec `power_on_threshold`, et affiche sa mesure sur un écran dessiné assez grand pour être lu.

```yaml
type: custom:ha-appliance-card
appliance_type: water_pump
state_entity: switch.surpresseur
pressure_entity: sensor.surpresseur_pression
```

```yaml
type: custom:ha-appliance-card
appliance_type: water_pump
pump_layout: sump
state_entity: switch.pompe_relevage
level_entity: sensor.relevage_niveau
level_max: 100
high_level_entity: binary_sensor.relevage_niveau_haut
```

```yaml
type: custom:ha-appliance-card
appliance_type: spa
state_entity: climate.spa
bubbles_entity: switch.spa_bulles
light_entity: light.spa
```

```yaml
type: custom:ha-appliance-card
appliance_type: meter
state_entity: sensor.linky_papp
tariff_entity: sensor.linky_ptec
```

```yaml
type: custom:ha-appliance-card
appliance_type: christmas_tree
state_entity: switch.sapin
tree_palette: red_gold
```

Une VMC simple flux à deux vitesses : le switch d'arrêt est l'état, le switch de vitesse choisit petite ou grande vitesse.

```yaml
type: custom:ha-appliance-card
appliance_type: hrv
hrv_layout: single
state_entity: switch.vmc_marche
high_speed_entity: switch.vmc_vitesse
```

Une VMC double flux pilotée par trois relais, un booléen par vitesse, lue sur sa prise mesurée (#78) :

```yaml
type: custom:ha-appliance-card
appliance_type: hrv
state_entity: sensor.vmc_puissance
speed_entities:
  - input_boolean.vmc_1
  - input_boolean.vmc_2
  - input_boolean.vmc_3
```

Une pompe de relevage sur une prise connectée laissée allumée :

```yaml
type: custom:ha-appliance-card
appliance_type: water_pump
pump_layout: sump
state_entity: switch.prise_relevage
power_entity: sensor.prise_relevage_puissance
power_on_threshold: 20
```

Un véhicule électrique sur son chargeur (#72) : la prise suffit. Au-dessus de 40 W il est *En charge* (le courant va du chargeur au véhicule, le voyant du chargeur pulse en rouge), en dessous *Chargée* (voyant vert), et *Débranchée* quand la prise est coupée, le véhicule grisé et le câble au sol. Le seuil se règle avec `power_on_threshold`.

```yaml
type: custom:ha-appliance-card
appliance_type: mobility
mobility_layout: offroad
state_entity: switch.prise_atelier
power_entity: sensor.prise_atelier_power
battery_entity: sensor.trottinette_batterie   # facultatif
```

Un chargeur de batterie sur prise connectée (HACF #209) : au-dessus de 15 W il est *En charge*, la jauge se remplit segment par segment puis repart de zéro, le courant descend par le fil rouge et remonte par le noir ; en dessous il est en *Maintien de charge*, jauge pleine, voyant vert allumé et courant qui circule plus lentement. Ce qu'il charge est dessiné à côté, ses voyants de mode sont ceux que vous choisissez.

Un Victron Blue Smart IP65 est dessiné tel quel, reconnu à son nom ou avec `charger_model: victron`. Donnez son capteur *État de charge* (Victron BLE, `charge_state`) en `state_entity`, ou en `charge_stage_entity` à côté d'une prise : bulk et absorption donnent *En charge*, float et storage *Maintien de charge*, un défaut une erreur, et le voyant de la phase s'allume sur le chargeur comme sur le vrai.

```yaml
type: custom:ha-appliance-card
appliance_type: mobility
mobility_layout: charger
charger_target: motorcycle
charger_modes: [moto, agm]
state_entity: switch.prise_chargeur
power_entity: sensor.prise_chargeur_puissance
```

</details>

### Robots et jardin

Un aspirateur traîneau sur une prise connectée est un `canister_vacuum` : *Éteint*, *Prêt* tant que sa prise est allumée, *Aspiration* au-dessus de 50 W, la poussière aspirée par sa brosse. `vacuum_color` dessine son corps `red` (rouge, défaut) \| `black` \| `white` \| `grey` \| `blue` \| `yellow`.

```yaml
type: custom:ha-appliance-card
appliance_type: canister_vacuum
state_entity: switch.prise_aspirateur
power_entity: sensor.prise_aspirateur_puissance
```

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `irrigation_layout` | arrosage | `sprinkler` (une tête escamotable sur sa pelouse) \| `tap` (un programmateur sur le robinet du jardin, son tuyau et sa lance) \| `drip` (un potager en bac dont la ligne de goutte à goutte goutte et fonce la terre) \| `flowers` (un massif de fleurs et ses deux micro-asperseurs oscillants). Non renseigné, un nom qui dit Gardena, LinkTap, Sonoff, robinet ou timer donne un programmateur, *goutte*, *potager* ou *vegetable* un potager, *massif* ou *fleur* un massif. |
| `tap_model` / `tap_wall` | arrosage | Le programmateur : `generic` ou `sonoff` (la vanne Zigbee noire et orange de Sonoff, reconnue aussi par le nom), sur un mur en `brick` (défaut), en crépi blanc `render`, ou `none`, le robinet étant alors monté sur un tuyau sortant du sol. |
| `watering_duration_entity` | arrosage | La durée de l'arrosage (celle du Sonoff, un number ou une entrée) : la barre se remplit pendant l'arrosage. Sans elle, la barre vient du temps écoulé depuis le début de l'arrosage et de `remaining_time_entity`. |
| `zone_entity` / `next_run_entity` | arrosage | La zone arrosée et le prochain arrosage, en lignes. `remaining_time_entity` affiche le temps restant sur le dessin pendant l'arrosage. |
| `rain_delay_entity` | arrosage | Une pause pluie, allumée ou un nombre d'heures : *Pause pluie*, la pluie qui tombe sur la pelouse. |
| `soil_moisture_entity` | arrosage | L'humidité du sol, en % : une jauge sur un piquet dans la pelouse, et une ligne, orange sous 25 %. |
| `robot_layout` | robot | `vacuum` \| `mop` \| `combo` (un robot qui aspire et lave : brosse, patin et réservoir sur le robot, le sol mouillé derrière lui, une station qui lave et qui vide) \| `mower` \| `stick` (un aspirateur balai sur son support mural) \| `floor_washer` (un laveur de sol dans sa station). Sans lui, un nom qui dit balai, sans fil ou Dyson en fait un aspirateur balai, Tineco, Roborock F25, Dyad ou laveur de sol un laveur de sol, une entité `lawn_mower` ou un nom qui dit tondeuse, Landroid ou Automower en fait une tondeuse, Braava ou laveur un robot laveur, et combo, hybrid ou 2 en 1 un robot qui fait les deux. `pool` dessine un robot de piscine dont le câble le suit, avec son `remaining_time_entity` sur son boîtier ; un nom qui dit piscine, pool, Dolphin, Maytronics, Aiper, Zodiac ou Polaris le choisit. |
| `robot_station` | robot | `station` (défaut : la station de vidage de l'aspirateur, la station de lavage du laveur) \| `box` (une station rectangulaire, façon Ecovacs, Dreame ou Mova : le robot à moitié dans sa niche basse, le bac à poussière derrière la façade, le niveau des réservoirs d'eau en façade) \| `tower` (une station haute, façon Mova Z70 : deux panneaux au-dessus de la niche du robot et une colonne en cristal sur son côté droit, son bandeau allumé pendant que le robot nettoie, qui respire pendant la charge et rouge en cas d'erreur, son rouleau qui sort du robot et tourne pendant le lavage ou le séchage, #175) \| `roborock` (la station Ultra de Roborock, S7 MaxV Ultra et S8 Pro Ultra : trois couvercles sur le dessus, une niche sombre au-dessus d'une rampe striée) \| `dock` (la petite base d'un robot simple, Xiaomi ou premiers Roborock : un boîtier arrondi debout derrière lui, façade sombre, #175) \| `base` (une base de charge seule). |
| `robot_station_color` | robot | La couleur de la station rectangulaire : `white` (par défaut) \| `black` \| `gold` (blanche avec une façade dorée). Celle de la station haute : `stone` (par défaut, pierre sombre) \| `black` \| `white`. Celle de la station Roborock et de la petite base : `white` (par défaut) \| `black`. |
| `robot_style` | robot (aspirateur, combiné) | `classic` (par défaut) \| `turret` (un robot blanc à tourelle laser en relief et sa bande orange, comme les premiers Xiaomi et Roborock). |
| `robot_camera` | robot | `true` dessine un module caméra sur le pare-chocs du robot, qui balaie devant lui pendant qu'il travaille. |
| `robot_clean_mode_entity` | robot (combiné, laveur de sol) | Ce que le robot est réglé pour faire, un `select` comme le mode de nettoyage de Dreame. Aspiration : la brosse tourne sur un sol sec. Lavage : la brosse s'arrête, le patin est mouillé. Les deux, lavage après aspiration ou rien de réglé : les deux à la fois, la carte ne sachant pas à quelle étape il en est. Une intensité de serpillière à `off` veut dire aspiration seule. Affiché aussi en ligne. |
| `shortcut_entities` | robot | Vos routines de nettoyage enregistrées, un `button` par routine (les raccourcis de Dreame), des `input_button` ou des `script`, ou un seul `select`. Une ligne *Raccourci* ouvre un menu avec leurs noms ; en choisir un le lance. Jusqu'à 12. |
| `robot_tanks` | robot (aspirateur, laveur, combiné) | Où dessiner les niveaux de `robot_clean_tank_entity` et `robot_dirty_tank_entity` : `station` (par défaut, sur sa façade) \| `side` (deux bacs transparents avec leur couvercle, à gauche). |
| `robot_clean_tank_entity` / `robot_dirty_tank_entity` | robot | Les réservoirs d'eau propre et d'eau sale de la station : un niveau en %, ou un capteur binaire allumé quand le propre est vide ou le sale plein. Un capteur en mots marche aussi : *Non installé* ou *Non installé ou complet* est signalé et affiché tel que le dit l'intégration. En lignes, le propre signalé à 15 % ou moins et le sale à 85 % ou plus, et dessinés sur la façade de la station. |
| `mower_style` | robot (tondeuse) | `classic` \| `navimow` (une Segway Navimow : coque grise, couvercle chromé rond sur un anneau de lumière, grosses roues avant orange). Sans lui, un nom qui dit Navimow ou Segway en dessine une. |
| `mower_color` | robot (tondeuse, style `classic`) | La coque de la tondeuse : `fir_green` (vert sapin : Bosch, Parkside, Robomow) \| `lime` (vert pomme : Greenworks) \| `orange` (Stihl, Husqvarna, Worx) \| `blue` (bleu : Gardena) \| `white` \| `grey` \| `black` \| `red`. Sans lui, `illustration_color`, sinon anthracite. |
| `robot_shelter` | robot | `true` dessine un abri au-dessus de la base d'une tondeuse. La pluie s'arrête sur son toit. |
| `robot_shelter_style` | robot | `lean_to` (défaut, un appentis en bois au toit de tôle) \| `shell` (une coque moulée sur un pied) \| `garage` (un mur arrière qui se prolonge en long toit au-dessus de la tondeuse, sur un tapis sombre, comme les garages Navimow ou Husqvarna). |
| `robot_shelter_color` | robot | La couleur de la coque ou du garage (noir par défaut pour le garage) : `white` (défaut) \| `grey` \| `black` \| `green` \| `orange`. |
| `washer_light` | robot (laveur de sol) | La lumière qu'il projette au sol pendant l'utilisation : `auto` (défaut : la violette d'un Roborock F25, aucune sinon) \| `none` \| `purple` (violet) \| `blue` (bleu) \| `green` (vert) \| `white` (blanc). Avec `robot_clean_mode_entity` sur son mode, de la vapeur sort en mode vapeur (#193). |
| `away_threshold` | robot | Un aspirateur balai ou un laveur de sol lu sur la prise de son support : au-dessus de `power_on_threshold` (5 W par défaut) il est *En charge*, en dessous *Chargé*, et à `away_threshold` (1 W par défaut) ou moins *Hors de la base*, en utilisation ou mal accroché, son support dessiné vide. La prise coupée affiche *Éteint*, qu'elle soit l'entité d'état ou l'interrupteur de la carte (`toggle_entity`). |
| `robot_floor` | robot | Le sol sur lequel travaille un aspirateur ou un laveur : `rug` (tapis, défaut de l'aspirateur) \| `tiles` (carrelage, défaut du laveur) \| `parquet` \| `smooth` (sol lisse). |
| `robot_floor_color` | robot | La teinte de ce sol, quel qu'il soit : `white` (blanc) \| `beige` \| `grey` (gris) \| `anthracite` \| `oak` (chêne) \| `walnut` (noyer) \| `terracotta` \| `blue` (bleu) \| `green` (vert) \| `red` (rouge). Sans elle, chaque sol garde sa couleur. |
| `robot_controls` | robot | `true` ajoute les boutons du robot, sur une entité `vacuum` ou `lawn_mower` : *Démarrer* hors du travail, *Pause* au travail, *Retour à la base* loin d'elle. `controls_always: true` montre les trois en permanence. |
| `battery_corner` | robot | `true` déplace la batterie des lignes vers un coin de la carte, en icône et en pourcentage, orange à 20 % ou moins. Un appui ouvre son entité. |
| `robot_status_entity` | robot | L'état détaillé de l'intégration, lu pour ce que le dessin sait montrer : la station qui vide le bac, lave ou sèche la serpillière, la pluie qui garde une tondeuse à la base, la coupe des bordures. L'attribut `status` d'une entité aspirateur est lu sans lui. Le *Charge terminée* de Dreame se lit *À la base*, son *Retour au nettoyage* ou *Retour à Vider automatiquement* se lit *Retour à la base*. Avec `state_show_raw: true`, la carte affiche cet état avec les mots de l'intégration, *Charge terminée* restant *À la base*. |
| `robot_room_entity` | robot (aspirateur, laveur, combiné) | La pièce où se trouve le robot (`current_room` de Dreame et Roborock) : une ligne tant qu'il n'est pas à sa base (#175). |
| `robot_task_entity` | robot (aspirateur, laveur, combiné) | La tâche en cours (`task_type` de Dreame : *Nettoyage partiel*, *Nettoyage des bords boosté*...) : une ligne tant qu'il y en a une. Sur un robot à rampe lumineuse (`robot_station: tower`), les deux bouts de la rampe s'allument pour les plus poussées : boosté, intensif, sous pression, tambour accéléré (#175). |
| `battery_entity` | robot | La batterie, en %, quand l'entité du robot ne la porte pas. Sur la base, *En charge* sous 100 %, *À la base* au-dessus. |
| `robot_bin_entity` / `robot_water_entity` | robot | Un bac plein, un réservoir d'eau vide : un capteur binaire allumé, un capteur qui le dit, ou un niveau en % (vide à 5 % ou moins, son niveau dessiné sur une jauge à côté d'un robot aspirateur et laveur, dans le robot pour un laveur). |
| `robot_rain_entity` | robot | La pluie qui garde une tondeuse sur sa base : un nuage et sa pluie sur la pelouse. |
| `robot_winter` / `robot_winter_entity` | robot | Une tondeuse ou un robot de piscine rangés pour l'hiver (le robot posé sur la margelle sous la neige, le bassin sous sa bâche) : `true`, ou n'importe quelle entité on/off (un `input_boolean`, une automatisation à date fixe). Elle affiche *Hivernage* quoi que dise son intégration, débranchée comprise, sous la neige qui tombe sur sa pelouse, sa base et elle-même, sans aucune ligne. |
| `robot_detergent_entity` | robot (aspirateur, laveur, combiné) | Le détergent de la station, en ligne : un niveau en %, ou ce qu'en dit l'intégration (Dreame : *Installé*, *Désactivé*, *Détergent faible*), signalé sous 15 % ou quand il est faible (#175). |
| `robot_lds_entity` | robot (aspirateur, combiné) | La tourelle laser que certains robots rentrent dans leur corps (`lds_status` de Dreame et Mova) : éteinte, elle est dessinée rentrée (#175). |
| `progress_entity` | robot | L'avancement du nettoyage en %, en barre pendant qu'il nettoie (`cleaning_progress` de Dreame). |
| `robot_drying_progress_entity` / `robot_drying_left_entity` | robot (laveur, combiné) | Pendant que la serpillière sèche sur la station, la barre montre l'avancement du séchage et une ligne le temps restant (`drying_progress` et `drying_left` de Dreame, #175). |
| `robot_error_entity` | robot | L'erreur, en mots : le robot fume et son texte s'affiche. *no error*, *none*, `0` et leurs semblables n'en sont pas, dans toutes les langues de la carte (*Aucune erreur*, *Pas d'erreur*, *Keine Fehler*...) : un capteur template qui met un code d'erreur en mots marche tel quel. Un sac de station plein (*dust_bag_full*, *Dust Bag Full*, *Sac plein*, *Staubbeutel voll*..., dans cette entité, le statut ou les attributs du robot) n'est pas une erreur : l'état affiche *Sac plein*, même pendant le nettoyage, et la station déborde. Un réservoir d'eau vide, un réservoir d'eau sale plein ou une batterie faible (*water_empty*, *dirty_water_box_hoare*, *Réservoir d'eau vide*, *low_battery*...) non plus : l'état le dit, la jauge de la station clignote et un petit signe s'affiche au-dessus du robot. Une batterie revenue au-dessus de 30 % ou un niveau de réservoir qui dit le contraire fait oublier le mot périmé. |

</details>

<details>
<summary><b>Robots et aspirateurs : robots, tondeuses, aspirateurs balais et laveurs de sol</b></summary>

Lu depuis l'entité `vacuum` ou `lawn_mower` de Home Assistant : *Nettoyage*, *Lavage* ou *Tonte*, *Retour à la base*, *En pause*, *À l'arrêt*, *En charge* puis *À la base* une fois plein, *Erreur*. Le robot quitte sa base et fait des allers-retours sur son sol, un tapis, du carrelage ou une pelouse dont l'herbe est coupée sous la tondeuse, et son anneau prend la couleur de son état. Un état détaillé en dit plus : la station qui vide le bac, lave ou sèche la serpillière, la *Coupe des bordures*, la *Pluie*. Un bac plein ou un réservoir vide le passent en orange ; une erreur le fait fumer, avec une marque de colère. Ses lignes donnent la batterie, le réservoir d'eau et le texte de l'erreur.

```yaml
type: custom:ha-appliance-card
state_entity: lawn_mower.landroid
robot_status_entity: sensor.landroid_status
battery_entity: sensor.landroid_battery
robot_error_entity: sensor.landroid_error
robot_shelter: true
```

Un aspirateur balai ou un laveur de sol se lit sur la prise de son support ou de sa station, et le courant parcourt le câble pendant la charge. L'intégration d'un laveur de sol (Tineco, Roborock) en dit plus : debout dans sa station, un voyant vert qui clignote pendant la charge ; *Nettoyage* pendant l'utilisation, penché, avec un va-et-vient sur le sol ; *Autonettoyage* et *Séchage du rouleau* à travers la façade de la station devenue transparente, le rouleau tournant dans l'eau puis dans l'air chaud (#193) ; réservoir d'eau sale plein, réservoir d'eau propre vide, brosse emmêlée en *Erreur*. Sur un Roborock, les voyants sont sur l'écran : vert en charge, bleu pendant le lavage du rouleau, rouge pendant son séchage. Avec `robot_error_entity`, un rouleau emmêlé ou bloqué, une tête trop chaude, une pièce mal installée, des contacts de charge sales et une batterie faible ont chacun leur dessin.

```yaml
type: custom:ha-appliance-card
appliance_type: robot
robot_layout: floor_washer
state_entity: sensor.tineco_vacuum_status
battery_entity: sensor.tineco_battery
robot_bin_entity: sensor.tineco_waste_water_tank
robot_water_entity: sensor.tineco_fresh_water_tank
robot_error_entity: sensor.tineco_brush_roller
```

</details>

### Animaux

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `filter_life_entity` / `filter_reset_entity` / `filter_due_below` | fontaine | La durée de vie restante du filtre, sur une ligne, et un bouton de réinitialisation (un bouton, un interrupteur ou un script). Jours, heures, minutes et secondes se comptent en jours, un pourcentage reste un pourcentage, et une date (le prochain changement) donne les jours qui restent. À `filter_due_below` ou en dessous (3 pour des jours, 10 pour un pourcentage par défaut), l'état lit *Filtre à changer*, et la ligne et le voyant passent à l'orange. |
| `pump_clean_entity` / `pump_reset_entity` | fontaine | Pareil pour la pompe : la durée ou la date avant son nettoyage, avec le même seuil, et un bouton de réinitialisation. L'état lit *Pompe à nettoyer*. |
| `pump_running_entity` | fontaine | La pompe, quand l'intégration la lit à part de l'alimentation (le *Pump running* de Petkit, le statut *watering* de Xiaomi) : l'eau ne coule que si les deux le disent. Une ligne *Dernière marche de la pompe* donne l'heure de son dernier arrêt, ou *En marche*. |
| `water_level_entity` / `level_empty_below` | fontaine | L'eau restante : un pourcentage, qui remplit le réservoir sur le dessin ; un mot (`low`, `lack`, `shortage`, `level_1`… ou `normal`, `medium`, `full`) ; ou un contact, allumé quand elle manque, ou allumé tant qu'il y a de l'eau pour un contact d'humidité (Petlibro). Un nombre dans une autre unité (un niveau de 1 à 4, des millilitres) ne se lit contre `level_empty_below` que si celui-ci est réglé. À `level_empty_below` ou en dessous (10 par défaut), l'état lit *Peu d'eau*, en rouge, avant tout le reste : une pompe à sec grille. Le jet s'arrête alors, comme pompe arrêtée, et la vasque se retrouve à sec. |
| `litter_layout` | litière | `globe` (un globe qui tourne sur sa base, façon Litter-Robot) \| `box` (une boîte fermée à l'entrée ronde, façon Petkit Pura). Non renseigné, un nom qui dit Petkit, Pura ou box donne une boîte. L'état se lit en mots ou dans les codes du Litter-Robot (`rdy`, `ccp`, `cst`, `dfs`...) : *Prête*, *Nettoyage* (le cycle complet : le globe ou le tambour tourne, la litière reste à plat au fond et les agglomérats sont tamisés, puis il nivelle et revient), *Chat dedans*, *Tiroir plein*, *Défaut*. |
| `waste_drawer_entity` / `litter_level_entity` | litière | Le remplissage du tiroir à déchets et le niveau de litière, en % : une jauge sur le tiroir et des lignes, orange à partir de 80 % de remplissage ou de 20 % de litière restante. |
| `pet_weight_entity` / `visits_entity` / `last_use_entity` | litière | Le poids du chat, les passages du jour et le dernier passage, en lignes. |
| `cat_present_entity` | litière | Un capteur qui voit le chat : *Chat dedans*, le chat à l'entrée. |
| `feeder_layout` | distributeur | `tower` (défaut, un réservoir carré sur son socle) \| `canister` (un réservoir rond sur un socle rond) \| `double` (deux sorties et deux gamelles) \| `dual_split` (deux réservoirs au-dessus d'une gamelle partagée par le milieu) \| `rotary` (des assiettes sur un plateau tournant sous un couvercle, pour la pâtée). |
| `fountain_layout` | fontaine | `square` (défaut, un réservoir carré avec une fenêtre sur l'eau) \| `round` (un tambour rond au rebord inox, le voyant au pied de la face avant). |
| `level_b_entity` | distributeur | Le niveau du second réservoir, sur un distributeur qui en a deux (`dual_split`), lu comme `level_entity` et avec les mêmes `level_empty_below` et `level_max`. Il remplit la fenêtre de droite, a sa propre ligne, et vide il fait passer l'état à *Réservoir vide* en ne vidant que sa moitié. Au repos, la ligne d'état donne le plus bas des deux niveaux, celui à remplir en premier. L'éditeur ne le propose que pour `dual_split`. |
| `portions_today_entity` / `weight_today_entity` | distributeur | Ce qui a été servi aujourd'hui, sur une seule ligne. Sans entité de poids, la carte calcule les grammes à partir de `portion_weight_entity` : rien n'est supposé sur la taille d'un repas. |
| `serving_size_entity` / `portion_weight_entity` | distributeur | Combien de portions par distribution, et ce que pèse une portion. |
| `schedule_entity` | distributeur | Le planning, dans les mots de l'intégration, sur une ligne qui s'enroule. |
| `last_feed_entity` | distributeur | L'horodatage du dernier repas, quand l'intégration en donne un. Sinon la carte le trouve : un `script` dit quand il a tourné pour la dernière fois, quoi qu'il l'ait demandé, un `button` porte l'heure de son dernier appui, et le compteur du jour bouge à chaque repas que le distributeur rapporte, y compris ceux qu'il sert sur son propre planning. |
| `level_entity` / `level_empty_below` / `level_max` | distributeur | Ce qui reste dans le réservoir : un pourcentage, qui remplit la trémie sur le dessin et se lit sur la ligne d'état au repos (*Réservoir à 74 %*), ou un contact qui dit seulement *vide*. À `level_empty_below` ou en dessous (0 par défaut), dans l'unité du relevé, l'état lit *Réservoir vide*, en orange, et la trémie se vide. Un réservoir compté en grammes ou en litres remplit la trémie, et donne son pourcentage, dès que `level_max` en donne la contenance. |
| `error_entity` | distributeur | Fait passer l'état en *Erreur*, et en *Réservoir vide* quand l'erreur se nomme elle-même (`no_food`, `empty`, et le même mot dans les autres langues). Un code de défaut vaut une erreur sur toute valeur autre que zéro. |
| `state_entity` | distributeur | Facultatif : un distributeur est au repos presque tout le temps, donc une commande ou un compteur suffisent. Quand il rapporte quelque chose, *on* se lit *Distribution* et les croquettes tombent. |

</details>

<details>
<summary><b>Distributeurs de croquettes</b></summary>

Un distributeur se lit, il ne se pilote pas : pas de cycle, pas de programme, pas de porte. Son état est calculé à partir de ce qu'il rapporte, *Réservoir vide*, *Erreur* ou *Distribution*, et au repos la ligne dit à quel point le réservoir est plein, ou rien quand la carte ne peut pas le savoir. La carte porte ce qui a été servi aujourd'hui et l'heure du dernier repas. Un réservoir vide est la seule chose qu'un distributeur ne peut pas régler tout seul : il prend la ligne d'état, et vide le réservoir et la gamelle sur le dessin. Un triangle rouge se lève avec lui, et il se lève aussi pour un blocage, avec les croquettes toujours dans le réservoir cette fois.

La commande est le point intéressant, parce qu'un distributeur a rarement un bouton. Celui-ci distribue depuis une liste réglée sur `START`, via Zigbee2MQTT :

```yaml
type: custom:ha-appliance-card
appliance_type: pet_feeder
start_entity: select.croquettes_feed
portions_today_entity: sensor.croquettes_portions_per_day
weight_today_entity: sensor.croquettes_weight_per_day
portion_weight_entity: number.croquettes_portion_weight
serving_size_entity: number.croquettes_serving_size
schedule_entity: sensor.croquettes_planning
```

L'option n'est pas écrite : une liste dont la seule vraie option est `START` n'a rien à demander. Celui-là distribue par un script, et compte ses repas avec un helper `history_stats` :

```yaml
type: custom:ha-appliance-card
appliance_type: pet_feeder
start_entity: script.distribuer_croquettes
portions_today_entity: sensor.croquettes_distributions_du_jour
state_entity: binary_sensor.distributeur_distribution
```

Une automation ou un `input_button` fait aussi bien l'affaire comme commande, et un `utility_meter` fait un bon compteur : `portions_today_entity` prend ce qui compte les repas, là où l'intégration le tient.

Un distributeur qui ne dit jamais qu'il sert, comme le C1 d'Aqara en Zigbee2MQTT, est dessiné *Distribution* pendant 30 secondes après un appui sur le bouton de la carte, et quand ses portions ou son poids du jour augmentent, quel que soit celui qui a servi le repas.

Trois entités se lisent aussi bien que dix : une ligne n'existe que si son entité répond.

Trois modèles sont dessinés, d'après les distributeurs du commerce : un réservoir carré avec une fenêtre sur ses croquettes, un réservoir rond, chacun avec une gamelle en inox posée dans son socle, et un double dont les deux becs remplissent chacun sa gamelle. La fenêtre se remplit selon le niveau, les croquettes tombent dans la gamelle pendant la distribution, et un réservoir vide laisse l'une et l'autre vides. Le petit écran affiche l'heure en vert comme les vrais, passe en bleu pendant la distribution, avec la portion quand `serving_size_entity` est renseigné, et en rouge sur un réservoir vide ou une erreur. La sécurité enfant et le verrouillage automatique se placent dans les coins du haut, chacun montrant s'il est enclenché :

```yaml
feeder_layout: canister
corner_entities:
  - switch.distributeur_auto_lock
  - switch.distributeur_child_lock
```

Deux autres couvrent les distributeurs qui n'entrent dans aucun des trois. `dual_split` a deux réservoirs côte à côte, par exemple les friandises à gauche et les croquettes à droite, chacun avec sa sortie au-dessus de sa moitié d'une seule gamelle large. Chaque réservoir lit son propre niveau, et celui qui se vide ne laisse nues que sa fenêtre et sa moitié de gamelle :

```yaml
feeder_layout: dual_split
state_entity: binary_sensor.distributeur_en_cours
level_entity: binary_sensor.distributeur_reservoir_1_bas
level_b_entity: binary_sensor.distributeur_reservoir_2_bas
```

`rotary` est un distributeur de pâtée : des assiettes sur un plateau tournant sous un couvercle percé d'une ouverture. Servir, c'est ouvrir, donc l'entité d'état est celle qui dit que le couvercle est ouvert, et pendant la distribution le plateau amène l'assiette suivante dans l'ouverture. Son niveau est le nombre d'assiettes restantes, compté sur celles qu'il contient :

```yaml
feeder_layout: rotary
state_entity: switch.distributeur_patee_couvercle
level_entity: counter.distributeur_patee_assiettes
level_max: 3
```

</details>

<details>
<summary><b>Fontaines à eau</b></summary>

Une fontaine tourne toute la journée, alors comme un distributeur elle se lit plus qu'elle ne se commande. Tant que la pompe tourne, l'eau monte en dôme au-dessus de la sortie, des cercles s'étalent sur le plateau en inox et des gouttes jaillissent sur ses bords, d'après un interrupteur ou la prise sur laquelle elle est branchée. Le reste de ce qu'elle dit, c'est ce qui demande un coup de main : l'eau d'abord, puis le filtre, puis la pompe, chacun prenant la ligne d'état et l'anneau lumineux sous le plateau, orange avec un badge de filtre pour le filtre et la pompe, rouge et clignotant avec un badge d'alerte pour l'eau.

```yaml
type: custom:ha-appliance-card
appliance_type: pet_fountain
state_entity: switch.fontaine_alimentation
filter_life_entity: sensor.fontaine_jours_filtre
filter_reset_entity: button.fontaine_reinitialiser_filtre
pump_clean_entity: sensor.fontaine_jours_nettoyage_pompe
pump_reset_entity: button.fontaine_reinitialiser_pompe
corner_entities:
  - switch.fontaine_voyant
info_entities:
  - select.fontaine_mode
```

Une fontaine qui ne connaît pas son niveau d'eau garde un réservoir à mi-hauteur sur le dessin plutôt que de le montrer vide.

Une fontaine hors ligne lit *Hors ligne*, sans voyant et son eau dessinée en gris.

L'état de la pompe se lit dans les mots des intégrations de fontaines, si bien qu'un mode marche aussi bien qu'un interrupteur : ce qui l'arrête d'abord (`off`, `Do not flow`, `closed`, `waterless`), puis ce qui la fait tourner (`on`, `flowing`, `constant`, `intermittent`, `smart`, `auto`, `motion`, `open`…).

| Intégration | Pompe ou mode | Eau | Filtre et pompe |
|---|---|---|---|
| Petkit ([Jezza34000](https://github.com/Jezza34000/homeassistant_petkit), [RobertD502](https://github.com/RobertD502/home-assistant-petkit)) | Interrupteur ; *Pump running* dans `pump_running_entity` ; `Continuous`, `Intermittent`, `Motion activated` | *Water lack warning*, ou `normal`/`low`/`empty` | Filtre en % ou en jours, prochain rinçage en date |
| Xiaomi ([xiaomi_miot](https://github.com/al-one/hass-xiaomi-miot), Xiaomi Home) | Interrupteur ; `Common`/`Smart`, `Auto`/`Interval`/`Constant` ; statut `watering`/`waterless` | Contact de manque d'eau | Filtre et nettoyage en jours ou en heures |
| Petlibro | `Flowing Water (Constant)`, `Intermittent Water (Scheduled)`, `Off` | Poids en %, ou le contact d'humidité de l'eau | Jours de filtre et de nettoyage |
| Catlink | `Flowing mode`, `Eco-mode`, `Smart mode` | Niveau d'eau en % | Vie du filtre en % |
| Tuya, tuya-local | Interrupteur ou vanne (`open`/`closed`) ; `normal`, `smart`, `night`, `motion` | `level_1`…`level_3`, `low`/`medium`/`full`, ou un contact | Filtre et pompe en minutes ou en jours ; interrupteurs de réinitialisation |

</details>

### Énergie et mobilité électrique

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `battery_entity` / `battery_low` | onduleur | La charge de la batterie, en % : la jauge de l'onduleur se remplit par cinquièmes, orange à 40 % ou moins, rouge à `battery_low` (20 % par défaut) ou moins. Sur batterie, à ce niveau ou avec le `LB` de NUT, il affiche *Batterie faible*. |
| `runtime_entity` | onduleur | L'autonomie restante, en secondes comme NUT la donne, ou en minutes ou en heures : une ligne, et l'écran de l'onduleur quand il est sur batterie. |
| `load_entity` / `nominal_power` | onduleur | La charge, en % : l'énergie circule plus vite quand elle monte, et à 100 % ou plus c'est une *Surcharge*. Avec `nominal_power` (en W) et sans `power_entity`, la ligne la donne aussi en watts. |
| `input_voltage_entity` | onduleur | La tension à la prise, en ligne. Sans `state_entity`, sous 100 V l'onduleur est sur batterie. |
| `mobility_layout` | mobilité | `scooter` (trottinette) \| `offroad` (trottinette tout-terrain à double suspension, comme l'Ausom DT2 Pro) \| `ebike` (vélo électrique) \| `gyropode` \| `motorcycle` (moto électrique) \| `charger` (chargeur de batterie). Sans réglage, il est lu dans le nom : CTEK, NOCO, OptiMate ou chargeur de batterie, Ausom, Dualtron ou tout-terrain, vélo ou bike, gyropode, moto ou Super Soco ; une trottinette sinon. Le chargeur d'une marque d'outillage (Makita, DeWalt, Milwaukee, Ryobi, Bosch...), un *chargeur de batterie d'outil* ou un *Akku Ladegerät* est aussi un chargeur de batterie, qui charge une batterie d'outil. |
| `charger_target` | chargeur de batterie | Ce qu'il charge, dessiné à côté : `battery` (batterie seule, par défaut) \| `motorcycle` (moto) \| `car` (voiture) \| `van` (camionnette) \| `tool` (une batterie d'outil glissée sur son chargeur, d'après le Makita DC18RC et la BL1850B : ni pinces ni câbles, la jauge à quatre voyants de la batterie qui se remplit pendant la charge, le voyant du chargeur rouge et clignotant, puis vert une fois *Chargée* ; pas de voyants de mode). Sans réglage, un nom de chargeur d'outil ou un `battery_color` choisit `tool`, sinon `battery`. |
| `charger_model` / `charge_stage_entity` | chargeur de batterie | Le chargeur dessiné : `standard` (défaut) \| `victron` (Blue Smart IP65, reconnu à son nom ; `12/5` dans le nom y écrit 12V et 5A). Le capteur de sa phase de charge : `bulk`, `absorption`, `float`, `storage`, `recondition`, `fault`… |
| `battery_color` | chargeur de batterie (outil) | La batterie : `teal` (bleu canard, défaut : Makita) \| `blue` (bleu : Bosch Professional) \| `green` (vert : Bosch, Metabo) \| `lime` (vert pomme : Ryobi) \| `yellow` (jaune : DeWalt) \| `red` (rouge : Milwaukee, Einhell) \| `orange` (Worx, Fein). |
| `vehicle_color` | chargeur de batterie | La couleur de la moto, de la voiture ou de la camionnette : `red`, `blue`, `white`, `black`, `grey`, `green`, `yellow`, `orange`. Sans réglage, une moto rouge, une voiture bleue et une camionnette blanche. |
| `charger_modes` | chargeur de batterie | Les voyants de mode allumés, une liste parmi `moto`, `car` (voiture), `agm`, `lithium`, `cold` (hiver). Aucun par défaut. |
| `battery_entity` | mobilité | La batterie du véhicule, en % : une barre de la jauge par quart, la suivante qui clignote en charge, et *Chargée* à 100 %. Sans elle, les barres se remplissent de 0 à 4 en boucle pendant la charge. |
| `meter_layout` | compteur | `linky` \| `box` (un compteur électrique numérique) \| `dome` (un compteur rond nord-américain sous sa cloche) \| `gas` (un compteur de gaz à membrane et ses rouleaux) \| `clamp` (pinces ampèremétriques dans le tableau électrique : disjoncteurs, module de mesure et un à trois câbles, chacun dans sa pince, avec son nom et sa puissance) \| `water` (un compteur d'eau en laiton, ses rouleaux, ses cadrans des litres et son étoile). Sans lui, une classe ou un nom gaz ou eau choisit le compteur de gaz ou d'eau, un Linky sinon. Son `state_entity` est soit un débit (W, kW, m³/h, L/min), à l'écran et en ligne, soit un index (kWh, m³, L), sur les rouleaux, en marche s'il a bougé dans les deux dernières minutes. |
| `tariff_entity` | compteur | La période tarifaire (BASE, HP, HC, une couleur Tempo), sur l'écran et en ligne. |
| `today_entity` / `total_entity` | compteur | La consommation du jour (un `utility_meter` ou celui de l'intégration), et l'index quand l'état est un débit, en lignes et sur le compteur. |
| `high_power` | compteur | À partir de cette puissance, le compteur passe en *Conso forte* et son voyant bat vite. 3000 par défaut, dans l'unité de l'entité d'état (VA ou W). |
| `export_total_entity` | compteur | L'index d'injection (kWh) d'un compteur électrique, en ligne *Index d'injection*. |
| `clamp_2_entity` / `clamp_3_entity` / `clamp_1_name` … `clamp_3_name` | compteur (pinces) | La puissance de la deuxième et de la troisième pince (un Shelly EM a deux pinces, un Pro 3EM trois ; au-delà, une deuxième carte), et le nom affiché sur l'étiquette de chaque pince (sinon celui de l'entité). La première pince est le `state_entity`. Chaque pince est aussi une ligne ; l'état vient de ce que les deux consomment. |
| `meter_direction` | compteur | `auto` (par défaut) : une puissance négative est injectée, le compteur lit *Injection* avec une diode verte \| `import` : un compteur qui ne fait que consommer, une valeur négative compte comme aucune consommation \| `export` : un compteur qui ne fait qu'injecter, quel que soit le signe. À 0 W, un compteur électrique lit *Pas de consommation*. \| `inverted` : un compteur compté à l'envers, le positif est injecté (`active_power` de GoodWe) |
| `range_entity` / `vehicle_lock_entity` | mobilité électrique | L'autonomie restante, et l'antivol : *Déverrouillé* en orange. |
| `power_entity` | solaire | La puissance produite par les panneaux, en W ou en kW : *Production* au-dessus de 15 % de `peak_power` (100 W sans lui), *Production faible* en dessous en plein jour, *Nuit* une fois le soleil couché (`sun.sun`, ou aucune puissance du tout sans lui). Le `state_entity` est facultatif : l'état d'un onduleur, dont les mots pour une panne font une *Erreur*. |
| `peak_power` | solaire | La puissance crête des panneaux, en W, dont le seuil de la *Production faible* est tiré. |
| `energy_today_entity` | solaire | L'énergie produite aujourd'hui, en ligne. |
| `solar_layout` | solaire | `ground` (défaut, deux panneaux sur leur support) \| `roof` (une maison avec ses panneaux sur le toit). |
| `solar_alert_entity` | solaire | Tout ce qui doit lever l'*Erreur* : l'onduleur fume. |
| `battery_entity` | batterie domestique | Le niveau, en %. Il remplit la jauge et l'écran, et à 10 % ou moins la batterie est en *Batterie basse*, en rouge. |
| `power_entity` / `power_inverted` / `power_on_threshold` | batterie domestique | Une seule puissance, positive en charge et négative en décharge, ou l'inverse avec `power_inverted: true`. Powerwall, Fronius et Sonnen la donnent dans l'autre sens : la carte les lit ainsi d'elle-même, et `power_inverted: false` a le dernier mot. Sous `power_on_threshold` (10 W par défaut) dans un sens comme dans l'autre, elle est *Au repos*, et *Pleine* à sa limite de charge. |
| `charge_power_entity` / `discharge_power_entity` | batterie domestique | Ce qui entre et ce qui sort, pour les batteries qui les mesurent à part (EcoFlow, Bluetti), à la place de `power_entity`. |
| `reserve_entity` / `charge_limit_entity` | batterie domestique | La réserve de secours, tracée en pointillés sur la jauge et donnée en ligne, et la limite de charge, *Pleine* une fois atteinte. |
| `battery_capacity` | batterie domestique | La capacité, en kWh : avec elle, les lignes disent dans combien de temps elle sera pleine, ou jusqu'à la réserve. |
| `battery_layout` | batterie domestique | `wall` (une batterie murale) \| `station` (une station portable) \| `stream` (EcoFlow STREAM Ultra, Pro, Max, AC et AC Pro) \| `stream_x` (STREAM Ultra X) \| `stream_5000` (STREAM 5000 et AC 5000) \| `powerocean` (EcoFlow PowerOcean). Sans lui, un nom qui dit STREAM Ultra, STREAM AC, STREAM 5000 ou PowerOcean prend son propre dessin, et un nom qui dit EcoFlow, Delta, Bluetti, Jackery, Anker ou station en fait une station. |
| `battery_alert_entity` | batterie domestique | Tout ce qui doit lever l'*Erreur* : un défaut du BMS. Un état qui dit panne fait de même. |
| `state_entity` | borne de recharge | Le statut de la borne : *Aucun véhicule*, *Véhicule branché*, *En attente d'autorisation*, *En charge*, *En décharge*, *Charge en pause*, *Charge programmée*, *Charge terminée*, *Erreur* ou *Hors ligne*, lu dans les mots d'OCPP et des intégrations de Home Assistant (voir *Bornes de recharge*). `state_map` accepte les dix : `no_vehicle`, `connected`, `awaiting_auth`, `charging`, `discharging`, `paused`, `scheduled`, `done`, `error` et `offline`. Facultatif : sans lui, la prise et le compteur le disent. |
| `vehicle_entity` | borne de recharge | Si une voiture est branchée : le contact d'une prise, ou l'état d'un câble en mots (`disconnected`, `cable_only`, `vehicle_connected`, `vehicle_locked`). Sans voiture, un statut reconnu devient *Aucun véhicule*, sauf une erreur. |
| `power_entity` / `power_on_threshold` | borne de recharge | La puissance, dans l'unité et la précision du compteur (*7,4 kW*). Le seuil est en W quelle que soit cette unité, 100 W par défaut : au-dessus, la puissance passe. Il ne sert qu'à défaut de statut, et à distinguer une voiture qui a sa charge d'une voiture en pause. |
| `session_energy_entity` | borne de recharge | L'énergie de la session, en *Chargé 12,4 kWh*. |
| `discharge_power_entity` | borne de recharge | La puissance que rend la voiture (V2H, V2G), comme le `Power.Active.Export` d'OCPP, en *Décharge 7,4 kW*. Au-dessus de `power_on_threshold`, la voiture est *En décharge* (voir *Charge bidirectionnelle*). |
| `current_limit_entity` | borne de recharge | La limite de courant, en *Limite de courant 16 A*. Un appui ouvre l'entité, qui est là où elle se règle. |
| `error_entity` | borne de recharge | Un contact allumé, un code autre que 0 ou un mot autre que *pas d'erreur* (le `NoError` d'OCPP, `ok`, `none`) fait passer l'état en *Erreur*, avec les mots de la borne sur une ligne. |

</details>

<details>
<summary><b>Panneaux solaires et batteries domestiques</b></summary>

Des panneaux solaires sur leur support au sol, ou sur le toit d'une maison. En production, un reflet passe sur les cellules et l'énergie descend le câble jusqu'à l'onduleur, plus vite quand le soleil est fort ; avec peu de puissance quelques nuages passent, et la nuit la lune et les étoiles se lèvent. La puissance et l'énergie du jour sont données en lignes.

```yaml
type: custom:ha-appliance-card
appliance_type: solar
power_entity: sensor.puissance_solaire
energy_today_entity: sensor.energie_solaire_aujourd_hui
peak_power: 800
solar_layout: roof
```

Une batterie domestique murale, une station portable, ou l'une des batteries domestiques d'EcoFlow (STREAM, STREAM Ultra X, STREAM 5000, PowerOcean), dont la barre lumineuse donne le niveau. Sa jauge se remplit avec son niveau, l'énergie entre en vert pendant la charge et sort en orange pendant la décharge, et l'écran donne le pourcentage. La réserve est une ligne en pointillés sur la jauge, et avec `battery_capacity` les lignes disent dans combien de temps elle sera pleine, ou jusqu'à la réserve. `illustration_color` peint son boîtier.

```yaml
type: custom:ha-appliance-card
appliance_type: home_battery
battery_entity: sensor.delta_pro_battery_level
charge_power_entity: sensor.delta_pro_total_in_power
discharge_power_entity: sensor.delta_pro_total_out_power
reserve_entity: number.delta_pro_backup_reserve_level
battery_capacity: 3.6
battery_layout: station
```

</details>

<details>
<summary><b>Onduleurs</b></summary>

Un onduleur entre la prise murale et le boîtier qu'il protège, avec son écran, ses trois voyants et sa jauge de batterie. Son `state_entity` est le capteur d'état de NUT, celui qui affiche `OL`, `OB DISCHRG` ou `OL CHRG`, ou le capteur en texte de l'intégration (*Online*, *On Battery*) : *Sur secteur* avec l'énergie qui va de la prise à l'onduleur, *en charge* pendant qu'il remplit sa batterie ; *Sur batterie* quand le secteur a disparu, la prise barrée, l'onduleur qui bipe et son écran qui compte l'autonomie ; *Bypass* et *Arrêt*. `LB` ou une charge basse sur batterie, `OVER` ou une charge de 100 %, et `RB` déclenchent *Batterie faible*, *Surcharge* et *Batterie à remplacer*. La batterie, l'autonomie, la charge et la tension d'entrée sont des lignes. L'intégration NUT de Home Assistant laisse `battery.runtime` désactivé : activez-le pour avoir l'autonomie.

```yaml
type: custom:ha-appliance-card
appliance_type: ups
state_entity: sensor.ups_code_d_etat
battery_entity: sensor.ups_charge_de_la_batterie
runtime_entity: sensor.ups_autonomie_de_la_batterie
load_entity: sensor.ups_charge
input_voltage_entity: sensor.ups_tension_d_entree
nominal_power: 520
```

</details>

<details>
<summary><b>Bornes de recharge</b></summary>

Une wallbox au mur, son voyant dans la couleur de ce que fait la borne : *Aucun véhicule*, *Véhicule branché* (une voiture qui attend), *En attente d'autorisation* (un badge ou l'appli), *En charge*, *En décharge* (la voiture qui rend de l'énergie), *Charge en pause* (par la borne ou par la voiture), *Charge programmée*, *Charge terminée* (la voiture encore branchée), *Erreur* ou *Hors ligne*. Avec une voiture branchée, la prise quitte son étui et le câble part vers la voiture ; pendant la charge, l'énergie court le long du câble, lumineuse dans la couleur de l'état et d'autant plus vite que la puissance est forte (quatre allures, d'un surplus solaire à 22 kW), et s'arrête pendant une pause. Le voyant respire pendant la charge et lentement quand elle est programmée, et clignote pour une autorisation et, plus vite, sur un défaut. Sous vos yeux, une voiture qu'on branche montre la prise qui suit le câble jusqu'à elle, une voiture qu'on débranche le câble qui revient, et la fin d'une charge un éclat du voyant. Avec *réduire les animations* activé sur l'appareil, rien ne bouge. N'importe quelle wallbox fait l'affaire : la carte lit le statut dans les mots d'OCPP et des intégrations de Home Assistant lui-même, `state_map` lui apprend tous les autres, et une borne sans statut se lit sur sa prise et son compteur.

| Intégration | Statut | Mots lus |
|---|---|---|
| OCPP ([ocpp](https://github.com/lbbrhzn/ocpp), 1.6 et 2.0.1) | Status Connector | `Available`, `Reserved` → aucun véhicule ; `Preparing` → véhicule branché ; `Charging` ; `SuspendedEVSE`, `SuspendedEV` → en pause ; `Finishing` → terminée ; `Faulted` → erreur |
| Peblar | State | `no_ev_connected` → aucun véhicule ; `charging` ; `suspended` → en pause ; `error`, `fault`, `invalid` → erreur |
| Ohme | Status | `unplugged` → aucun véhicule ; `plugged_in` → véhicule branché ; `pending_approval` → en attente d'autorisation ; `charging` ; `paused` ; `finished` → terminée |
| Tesla Wall Connector | Status | `not_connected` → aucun véhicule ; `connected`, `negotiating` → véhicule branché ; `charging`, `charging_reduced` ; `waiting_car` → en pause ; `charging_finished` → terminée ; `error` |
| NRGkick | Status | `standby` → aucun véhicule ; `connected` → véhicule branché ; `charging` ; `error` |
| OpenEVSE | Charging status | `not_connected` → aucun véhicule ; `connected` → véhicule branché ; `charging` ; `sleeping`, `disabled` → en pause ; `vent_required` et les défauts (`gfci_fault`, `no_ground`, `stuck_relay`…) → erreur |
| Lektrico | State | `available` → aucun véhicule ; `connected` → véhicule branché ; `need_auth` → en attente d'autorisation ; `charging` ; `paused` ; `paused_by_scheduler` → programmée ; `error` |
| Blue Current | Activity | `available` → aucun véhicule ; `charging` ; `error` ; `offline` |
| Webasto Next et Unite ([Modbus](https://github.com/tomwellnitz/Webasto-Next-Modbus)) | Charge Point State | `available`, `reserved` → aucun véhicule ; `preparing` → véhicule branché ; `charging` ; `suspended`, `suspended_evse`, `suspended_ev` → en pause ; `finishing` → terminée ; `error`, `faulted` → erreur |
| Wallbox | Status description | `Charging` ; `Discharging` ; `Paused`, `Waiting for car demand`, `Waiting in queue by …` → en pause ; `Scheduled` ; `Locked, car connected` → en attente d'autorisation ; `Error`, `Waiting MID failed` → erreur |
| Easee ([easee_hass](https://github.com/nordicopen/easee_hass)) | Status | `disconnected` → aucun véhicule ; `awaiting_start` → véhicule branché ; `awaiting_authorization` → en attente d'autorisation ; `charging` ; `awaiting_load_balancing` → en pause ; `awaiting_scheduled_start`, `awaiting_smart_start` → programmée ; `completed` → terminée ; `error_*` → erreur |
| Zaptec ([zaptec](https://github.com/custom-components/zaptec)) | Charger mode | `disconnected` → aucun véhicule ; `connected_requesting` → véhicule branché ; `connected_charging` → en charge ; `connected_finished` → terminée |
| go-e Charger | Car state | `Idle`, `Charger ready, no vehicle` → aucun véhicule ; `Wait for car`, `Waiting for vehicle` → véhicule branché ; `Charging` ; `Complete` → terminée ; `Error` |
| Alfen ([alfen_wallbox](https://github.com/leeyuentuen/alfen_wallbox)) | Status code socket | `Available`, `Cable connected` → aucun véhicule ; `EV connected` → véhicule branché ; `Authorizing` → en attente d'autorisation ; `Charging normal`, `Solar charging` → en charge ; `Wait vehicle charging`, `Waiting for power` → en pause ; `Finish wait vehicle` → terminée ; `Error …` |
| myenergi Zappi | Plug status | `EV Disconnected` → aucun véhicule ; `EV Connected` → véhicule branché ; `Waiting for EV`, `EV ready to charge` → en pause ; `Charging` ; `Fault` → erreur |
| Fronius Wattpilot, Hypervolt, SMA EV Charger, Charge Amps, Pod Point | Status | leurs mots aussi : `wait car`, `no car`, `sleep_mode`, `active_mode`, `station_locked`, `suspended-ev`, `out-of-service`, `connected-waiting-for-schedule`… |
| Tessie, Greencell, Nexblue, TechnoVE, Shelly EVE01, Besen, Victron GX | Status | `idle`, `disconnected`, `charger_free` → aucun véhicule ; `charger_insert`, `plugged_waiting` → véhicule branché ; `waiting_for_rfid` → en attente d'autorisation ; `charger_wait`, `ev_waiting`, `lb_waiting` → en pause ; `delay_waiting`, `high_tariff_period` → programmée ; `charger_end`, `charged` → terminée ; `pilot_fault`, `error_evse` → erreur |

Le statut se lit quelle que soit son écriture : majuscules, espaces, tirets et virgules s'effacent, si bien que `Waiting for car demand`, `suspended-ev` et `charging_normal` retrouvent les mêmes mots. Le `Disconnected` d'une Wallbox peut être la borne coupée de son cloud plutôt qu'aucune voiture : `state_map: {Disconnected: offline}` le corrige. L'état du véhicule de go-e arrive traduit dans la langue de Home Assistant, et seuls les mots anglais sont lus ; evcc et openWB n'ont pas d'entité de statut, il faut alors leur donner leur prise et leur compteur.

Un mot au sens incertain reste tel qu'il vient, comme pour tout autre appareil : le `booting` de la Tesla, le `wakeup` de la NRGkick, les `updating_firmware` et `locked` de la Lektrico. De même pour un mot qui dit une chose sur une borne et une autre ailleurs : le `ready` de la Tesla est une voiture branchée, le `Ready` d'une Wallbox une borne sans voiture, et tous deux se lisent *Inactif* (`state_map: {ready: connected}` pour la Tesla). Une voiture qui cesse de prendre l'énergie (`SuspendedEV`, `suspended_ev`, le `waiting_car` de la Tesla) se lit *Charge terminée* une fois que la session contient de l'énergie et que la puissance ne passe plus, ce qui demande `session_energy_entity` et `power_entity` ; sinon c'est une pause. Une borne qui retient l'énergie (`SuspendedEVSE`, un `suspended` seul) reste en pause : elle reprend d'elle-même.

Les `unavailable` et `unknown` de Home Assistant se lisent *Hors ligne*. Une borne qui donne l'`Unavailable` d'OCPP comme un mot se règle avec `state_map`, puisque seule la majuscule l'en distingue (les `unavailable` en minuscules de Blue Current et de l'Unite ne peuvent pas l'être, et se lisent *Hors ligne*). Ce qui l'emporte, dans l'ordre : une `error_entity` qui signale une erreur, puis *Hors ligne*, puis une `vehicle_entity` qui dit qu'il n'y a pas de voiture, ce qui fait de tout statut reconnu sauf une erreur *Aucun véhicule*, puis le statut lui-même.

La Webasto Next, avec l'[intégration Modbus](https://github.com/tomwellnitz/Webasto-Next-Modbus) :

```yaml
type: custom:ha-appliance-card
appliance_type: ev_charger
state_entity: sensor.webasto_next_charge_point_state
vehicle_entity: sensor.webasto_next_cable_state
power_entity: sensor.webasto_next_active_power_total
session_energy_entity: sensor.webasto_next_charged_energy
current_limit_entity: number.webasto_next_charging_current_limit
start_entity: button.webasto_next_start_charging
stop_entity: button.webasto_next_stop_charging
```

Une borne sans statut, par sa prise et son compteur : sans voiture elle se lit *Aucun véhicule*, avec une voiture et la puissance au-dessus de `power_on_threshold` *En charge*, avec une voiture sans puissance *Véhicule branché*.

```yaml
type: custom:ha-appliance-card
appliance_type: ev_charger
vehicle_entity: binary_sensor.wallbox_prise
power_entity: sensor.wallbox_puissance
power_on_threshold: 500
```

Une borne qui donne les lettres du pilote de contrôle de la norme IEC 61851 se lit par `state_map`, puisqu'une lettre seule pourrait vouloir dire n'importe quoi sur une autre entité :

```yaml
type: custom:ha-appliance-card
appliance_type: ev_charger
state_entity: sensor.wallbox_cp_state
state_map:
  A: no_vehicle
  B: connected
  C: charging
  D: charging
  E: error
  F: error
```

Et l'`Unavailable` d'OCPP, un connecteur mis hors service, de la même façon :

```yaml
state_map:
  Unavailable: offline
```

#### Charge bidirectionnelle (V2H, V2G)

Une voiture qui rend de l'énergie, à la maison ou au réseau, se lit *En décharge*, dans le violet de l'énergie restituée du tableau de bord Énergie de Home Assistant, et l'énergie remonte le câble de la voiture vers la borne, dans une lueur qui scintille tout le long du câble. Aucune norme ne donne de statut à une borne pour cela : OCPP continue d'annoncer une charge jusqu'à la 2.1, l'ISO 15118-20 n'a pas d'état pour cela, et le fil pilote de l'IEC 61851 n'a pas de sens. La carte le lit donc là où il se dit :

- dans un mot, entier : `Discharging` (la Wallbox Quasar, la borne DC de Sigenergy, les intégrations Volvo et Volkswagen) et `v2g_discharging` (Renault) ;
- sur un compteur à part, `discharge_power_entity`, au-dessus de `power_on_threshold` : le `Power.Active.Export` d'OCPP, la puissance Powershare de Tesla ;
- sous zéro sur `power_entity`, pour un compteur qui compte en négatif l'énergie rendue (une Quasar en Modbus). Un compteur qui compte les deux sens de la même façon, comme celui du cloud Wallbox, ne dit rien du sens : le statut le dit.

Une voiture qui rend de l'énergie est en décharge quel que soit le nom que lui donne le statut, puisque OCPP annonce une charge ; une erreur, *Hors ligne* et une prise sans voiture passent toujours avant. Un mot qui ne fait que contenir le mot est autre chose : un mode à choisir (`immediateDischarging`), la batterie de la maison qui alimente la borne (`ChargingBecauseDischargingPvBattery`). Le V2L n'est pas lu non plus : une voiture qui alimente un appareil par sa propre prise n'a pas de wallbox sur son chemin.

Une wallbox OCPP qui sait se décharger, et une Wallbox Quasar :

```yaml
type: custom:ha-appliance-card
appliance_type: ev_charger
state_entity: sensor.wallbox_status_connector
power_entity: sensor.wallbox_power_active_import
discharge_power_entity: sensor.wallbox_power_active_export
```

```yaml
type: custom:ha-appliance-card
appliance_type: ev_charger
state_entity: sensor.wallbox_quasar_status_description
power_entity: sensor.wallbox_quasar_charging_power
current_limit_entity: number.wallbox_quasar_maximum_charging_current
```

Une entité qui porte le nom d'une wallbox dans les langues de la carte, de son fabricant ou d'OCPP est reconnue d'elle-même, comme un statut énuméré qui liste les mots d'une borne. L'éditeur remplit la prise, le compteur, la puissance rendue, la session, la limite de courant, l'erreur et les boutons de démarrage et d'arrêt depuis les entités de la borne, jamais son bouton de redémarrage ou de réinitialisation.

</details>

### Réseau, écrans et imprimantes 3D

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `state_entity` sur une imprimante 3D | imprimante 3D | L'état de l'imprimante, tel que chaque intégration l'envoie : `current_state` (OctoPrint), le capteur de l'imprimante (PrusaLink), `print_status` (Bambu Lab, Creality), `current_print_state` (Moonraker, Klipper), `current_status` (Elegoo), `machine_status` (Flashforge), `job_state` (Anycubic). Il se lit *Impression*, *Préparation*, *Préchauffage*, *En pause*, *Intervention requise*, *Terminé*, *Annulée*, *Échec*, *Erreur*, *En veille* ou *Hors ligne*. La plupart des intégrations disent *impression* dès que le code de départ chauffe : tant qu'une résistance reste à plus de 5 °C sous sa consigne et que la pièce n'a pas commencé, la carte affiche *Préchauffage* et la barre devient une jauge de chauffe. Hors d'une impression, le temps restant est masqué, car l'imprimante garde celui du dernier travail. |
| `phase_entity` | imprimante 3D | Ce que fait l'impression : `current_stage` de Bambu Lab, `print_status` d'Elegoo. Il se lit *Préchauffage*, *Nivellement du plateau*, *Changement de filament*, *Refroidissement*, *Calibrage* ou *Mise à l'origine* pendant une impression. Une étape qui dit que le travail s'est arrêté l'emporte sur l'état et sur la prise : une Elegoo garde son état machine à *printing* pendant une pause de filament, seul son statut d'impression dit `pausing`, `paused` ou `filament_unload_paused` (*En pause*, le dessin s'arrête, la progression reste) ou `error` et `filament_unload_abnormal` (*Erreur*). Une entrée de `state_map` pour le mot de l'étape dit ce qu'il est. |
| `program_entity` | imprimante 3D | Le fichier imprimé, sans son dossier ni l'extension du trancheur. |
| `nozzle_temperature_entity` / `nozzle_target_entity` / `bed_temperature_entity` / `bed_target_entity` / `chamber_temperature_entity` | imprimante 3D | Buse, plateau et enceinte, affichés *219 °C → 220 °C* tant que la consigne n'est pas atteinte. Une consigne est un capteur ou un `number` (Moonraker, Elegoo) ; à défaut, la carte lit un attribut `target` sur la mesure (Creality). La température de la buse s'affiche sur l'écran de l'imprimante, et une résistance qui a une consigne rougeoie. |
| `current_layer_entity` / `total_layers_entity` | imprimante 3D | La couche, en *84 / 190*. |
| `printer_layout` | imprimante 3D | `enclosed` (défaut : une enceinte dont le plateau descend quand la pièce monte) \| `open` (un cadre ouvert dont le portique monte). La pièce grandit avec la progression, dans la couleur de l'état, et la tête va et vient pendant l'impression. |
| `printed_part` | imprimante 3D | La pièce sur le plateau : `cube` (défaut), `pyramid` (pyramide), `duck` (un canard en plastique), `benchy` (le bateau Benchy), `figure` (un petit personnage), `cat` (un chat), `vase`, `knight` (un cavalier d'échecs) ou `rocket` (une fusée) ; ou `random` pour en tirer une nouvelle à chaque impression, gardée jusqu'à la suivante. Elle apparaît de bas en haut au fil de l'impression. |
| `printer_style` | imprimante 3D | L'imprimante dessinée : `bambu_x` (fermée, type Bambu Lab P1S ou X1) \| `elegoo_c` (fermée, type Elegoo Centauri) \| `bambu_a` (ouverte, type Bambu Lab A1) \| `elegoo_n` (ouverte, type Elegoo Neptune) \| `classic` (le dessin simple, qui suit `printer_layout`). Sans lui, le modèle dans l'entité ou le nom le choisit (`p1s`, `x1c`, `bambu`, `a1`, `centauri`, `neptune`), sauf si `printer_layout` dit le contraire. Sur les fermées le plateau descend quand la pièce grandit, sur les ouvertes c'est le portique qui monte. |
| `ams_entities` | imprimante 3D | Un boîtier de bobines, jusqu'à 4, une entité par bobine. Sa couleur, si elle est vide et si c'est la bobine active viennent des attributs : `color`, `empty`, `active` chez Bambu Lab, `filament_color_hex` chez Spoolman, ou de l'état lui-même, une couleur hexadécimale, comme les capteurs `A1 Color` à `A4 Color` du Canvas d'Elegoo. Une bobine sans couleur est grise. À côté de l'imprimante, un tube amène la couleur de la bobine active jusqu'au toit. |
| `camera_entity` | imprimante 3D, robot, distributeur | La caméra de l'appareil (celle de l'enceinte d'une imprimante, d'un robot ou d'un distributeur) : une icône caméra en haut à droite, sous la connexion, bleue quand elle filme en direct. Un appui ouvre son flux en direct. Trouvée toute seule sur l'appareil de l'imprimante. |
| `ams_position` | imprimante 3D | La place du boîtier : `side` (défaut, la carte a besoin de la largeur) \| `top` (sur l'imprimante, mieux sur une carte étroite). |
| `ams_humidity_entity` / `ams_drying_entity` | imprimante 3D | L'humidité du boîtier, en ligne, et s'il sèche : des traits de chaleur au-dessus et une ligne. |
| `ams_active_entity` | imprimante 3D | La bobine active par son numéro, `0` pour la première de `ams_entities`, quand les bobines ne le disent pas elles-mêmes : `Active Tray ID` chez Elegoo. |
| `ams_connected_entity` | imprimante 3D | Si le boîtier est branché : tant qu'il est `off`, l'imprimante est dessinée avec sa propre bobine. `Canvas Connected` chez Elegoo. |
| `screen_layout` | écran | `tv_feet` (défaut, télévision sur deux pieds) \| `tv_stand` (télévision sur pied central) \| `tv_wall` (télévision murale) \| `projector` (vidéoprojecteur sous sa toile) \| `computer` (écran et tour) \| `laptop` (ordinateur portable ouvert, batterie et chargeur lus comme ceux d'une tablette) \| `tablet_wall` (tablette murale sur son support plat) \| `tablet_frame` (tablette dans un cadre en bois, accrochée comme un tableau) \| `tablet_portrait` (tablette en hauteur avec une barre lumineuse) \| `mirror` (miroir connecté façon MagicMirror² : allumé, l'heure, la date, les prochains rendez-vous et un mot d'accueil en blanc sur le verre sombre, et la météo d'un `weather_entity` ; éteint, un miroir). Sans réglage, un nom qui dit miroir connecté ou magic mirror, projecteur, ordinateur ou tablette choisit le modèle, tout comme un `lock_entity` ou l'un des champs de tablette ci-dessous. |
| `weather_entity` | écran (miroir) | Une entité `weather` : son temps et sa température écrits en haut à droite d'un miroir connecté. |
| `screen_entity` | écran (vidéoprojecteur) | La toile motorisée du vidéoprojecteur, un `cover` (HACF #264) : dessinée sous le plafond dans son carter, descendue autant que le volet l'est (fermé, elle est descendue, comme un store), sa bordure noire et sa barre lestée, qui se balance avec une flèche pendant qu'elle bouge. L'image ne s'affiche que sur ce qui est descendu. Une ligne dit *Déployé*, *Déployé à 70 %*, *Replié*, *Déploiement* ou *Repli*. Seule, elle choisit le modèle `projector`. Sans elle, le vidéoprojecteur reste sous une toile fixe, comme avant. |
| `lift_entity` | écran (télé) | Le meuble TV élévateur motorisé de la télé, un `cover` (HACF #264), pour les modèles `tv_feet` et `tv_stand` : la télé est dessinée sur sa colonne dans un meuble en bois, sortie de la fente autant que le volet est ouvert (fermé, elle est cachée dedans), qui oscille avec une flèche pendant qu'elle bouge. Ce que la télé diffuse s'affiche dessus à mesure qu'elle sort. Une ligne dit *Déployé*, *Déployé à 40 %*, *Replié*, *Déploiement* ou *Repli*. Seul, il choisit le modèle `tv_feet`. Sans lui, la télé est posée comme avant. |
| `screen_image` | écran | L'image d'un écran allumé : `random` (défaut, une nouvelle à chaque allumage) ou l'une de `sunset`, `aquarium`, `bars`, `football`, `space`, `bounce`, `desktop`, `code`, `pong`, `dashboard`. Une tablette montre `dashboard` par défaut. Un lecteur qui fournit une jaquette l'affiche à la place pendant la lecture. |
| `media_entity` / `media2_entity` / `media3_entity` | écran | Jusqu'à trois `media_player` qui affichent quelque chose sur cet écran : la télé elle-même, et le boîtier ou la console qui a vraiment l'image. La carte suit celui qui joue, puis celui en pause, puis celui à l'accueil, puis celui allumé ; à égalité, le premier. Sa ligne le nomme et donne l'application ou la source, le titre et *Son coupé*. Sans mesure de puissance, les lecteurs disent aussi si l'écran est éteint, en veille ou allumé. |
| `lock_entity` | écran | Le verrouillage de session d'un ordinateur : un `lock`, un `binary_sensor` de classe verrou (off veut dire verrouillé) ou un capteur qui vaut `locked`, comme les remontent HASS.Agent, Go Hass Agent ou l'app macOS. Verrouillé, l'écran montre un cadenas. |
| `source_entity` | écran | L'entrée de l'écran : un `select` / `input_select` (comme la *source d'entrée* d'un moniteur) ou un `media_player`, dont la liste de sources est utilisée. La carte affiche l'entrée en cours sur une ligne et ajoute un bouton qui ouvre la liste pour en choisir une autre. |
| `screensaver_entity` | écran (tablette) | L'économiseur d'écran de la tablette, comme l'interrupteur *Écran de veille* de Fully Kiosk. Allumé, la carte dit *Économiseur d'écran* et dessine une horloge sur la vitre. En interrupteur, il a aussi son bouton. |
| `laptop_style` | écran (portable) | `classic` (un PC : plus épais, le pavé numérique, le pavé tactile et ses deux boutons) \| `thin` (façon MacBook). Sans lui, un nom qui dit MacBook dessine le fin, tout autre nom le classique. |
| `laptop_color` | écran (portable) | La couleur du portable : `silver` \| `space_grey` \| `black` \| `midnight` \| `gold` \| `rose`. Sans elle, le classique est noir et le fin argent, sauf si `illustration_color` est réglée. |
| `charging_entity` | écran (tablette) | Sur son chargeur : un `binary_sensor` comme le *Branché* de Fully Kiosk, ou un capteur qui vaut `charging` ou `full`. Le câble et un éclair s'affichent pendant la charge, et l'état le dit. |
| `motion_entity` | écran (tablette) | Ce que voit sa caméra frontale : allumé, la caméra s'éclaire en bleu, comme la barre lumineuse de la tablette en hauteur. |
| `url_entity` | écran (tablette) | La page affichée, comme la *Page actuelle* de Fully Kiosk : la carte garde le chemin, sans l'adresse. |
| `brightness_entity` | écran (tablette) | Sa luminosité : un `number` de 0 à 255 comme le donne Fully Kiosk, un pourcentage, ou une lumière. |
| `last_interaction_entity` | écran (tablette) | Le dernier contact : un capteur d'horodatage, ou toute entité dont le dernier changement est ce moment. |
| `reload_entity` | écran (tablette) | Un bouton qui recharge sa page, comme le *Charger l'URL de départ* de Fully Kiosk. |
| `restart_entity` | écran (tablette) | Un bouton qui redémarre son application, comme le *Restart app* de Kiosk Satellite. |
| `screenshot_entity` | écran (tablette) | Une `camera` ou une `image` de son écran, comme le *Screenshot* de Kiosk Satellite : affichée sur la vitre à la place du tableau de bord dessiné, quand le tableau de bord est affiché. |
| `tower_entity` | écran (ordinateur) | L'unité centrale sur une deuxième prise : un `switch` ajoute un bouton *Unité centrale*, un `sensor` de puissance une ligne *Unité centrale*. La diode de la tour la suit, et la carte affiche *Unité centrale allumée* quand l'écran est en veille. |
| `battery_entity` | écran (tablette) | Sa batterie, affichée dans un coin de la carte, en orange à 20 % et moins. |
| `network_layout` | réseau | `switch` \| `server` \| `nas` \| `rack` \| `router` \| `mini_pc` (un mini PC façon Beelink : son bouton allumé, son voyant qui scintille et l'air chaud de ses aérations en activité) \| `raspberry` (un Raspberry Pi, voir `raspberry_style`). Sans lui, un nom qui dit Raspberry Pi, Beelink, NUC, mini PC, NAS, Synology, QNAP, Unraid, switch, serveur, baie, routeur, modem, Bbox, Livebox, Freebox ou FRITZ!Box choisit le modèle, des disques en font un NAS, et les champs propres au routeur en font un routeur. |
| `switch_ports` | réseau | Les ports dessinés sur un switch : `8`, `16`, `24` ou `32`. Sans lui, le plus petit qui contient `ports_total`. |
| `ports_entity` / `ports_total` | réseau | Les ports utilisés, et combien le switch en a : une diode par port utilisé, en proportion au-delà de 32. Affiché *24/32*. |
| `poe_entity` | réseau | La puissance PoE fournie, ajoutée à la ligne des ports. |
| `download_entity` / `upload_entity` | réseau | Le trafic, dans n'importe quelle unité (B/s, kB/s, MiB/s, Mbit/s…). Au-delà de `busy_threshold` (10 Mbit/s par défaut), l'appareil est en *Activité*. |
| `cpu_entity` / `memory_entity` / `volume_entity` | réseau | Processeur et mémoire, en %, et le volume occupé. Un processeur au-delà de 80 % est en *Activité*. |
| `temperature_entity` | réseau | La température de l'appareil. À `temperature_alert` (70 °C par défaut) ou plus, il est en *Alerte*. |
| `fan_speed_entity` | réseau | La vitesse d'un ventilateur : à 0 tr/min, le ventilateur dessiné s'arrête. |
| `problem_entity` | réseau | Tout ce qui doit déclencher l'*Alerte* : un état de sécurité, un capteur de santé. |
| `clients_entity` | réseau (routeur) | Le nombre d'appareils connectés, en ligne. |
| `wan_entity` | réseau (routeur) | Le lien internet, un capteur de connectivité ou un état qui dit `online` / `offline` : quand il tombe, le routeur affiche *Pas d'internet*, en alerte. |
| `wifi_entity` | réseau (routeur) | Le Wi-Fi, un interrupteur : coupé, les ondes ne montent plus des antennes et le voyant Wi-Fi s'éteint. |
| `guest_wifi_entity` | réseau (routeur) | Le Wi-Fi invité, un interrupteur : une ligne qui le commande, et sur une FRITZ!Box le voyant Info allumé tant qu'il est activé. |
| `update_entity` | réseau | L'entité `update` de l'appareil (le micrologiciel d'un routeur, les paquets d'OpenMediaVault) : quand une mise à jour attend, une ligne *8.26 → 8.27* et sur une FRITZ!Box le voyant Info qui clignote. |
| `router_style` | réseau (routeur) | `generic` (un routeur à trois antennes) \| `fritz` (une FRITZ!Box debout sur son pied rouge, comme la 7583, la 5690 Pro ou la 6690) \| `fritz_flat` (une FRITZ!Box à plat comme la 7690, la 7590 ou la 7530). Une FRITZ!Box est reconnue à son nom. Ses cinq voyants suivent les entités : Power en ligne, Internet avec `wan_entity`, WLAN avec `wifi_entity`, Info pour la mise à jour ou le Wi-Fi invité, en rouge quand internet est coupé. |
| `raspberry_style` | réseau (Raspberry Pi) | `pi5` (un Pi 5 sous son ventilateur, par défaut) \| `board` (un Pi 3 ou un Pi 4 nu) \| `case` (le boîtier officiel rouge et blanc, couvercle retiré) \| `black` (un boîtier noir tout simple, un ventilateur dans le couvercle) \| `argon` (un Argon ONE). Lu dans le nom quand il le dit. Le ventilateur tourne, plus vite en activité ou trop chaud, et s'arrête avec un `fan_speed_entity` à zéro, dont la vitesse est aussi une ligne. Le voyant vert scintille avec l'activité et passe au rouge en alerte : trop chaud (`temperature_alert`), ou un `problem_entity` actif, comme le capteur d'alimentation de l'intégration Raspberry Pi. |
| `disk1_entity` … `disk8_entity` / `bays` | réseau | Une entité par disque, n'importe laquelle des siennes : la carte les lit toutes. Sa diode est verte quand tout va bien, bleue quand il lit ou écrit, faible quand il dort, orange quand il est à surveiller, rouge quand il est en panne. `bays` : `1`, `2`, `4` ou `8` baies dessinées sur un NAS, une baie vide n'a pas de tiroir. |

</details>

<details>
<summary><b>Écrans : télévision, vidéoprojecteur, ordinateur, tablette murale</b></summary>

Lu sur sa prise connectée : *Éteint* à 0 W (un demi-watt compte encore pour rien), *En veille* jusqu'à `power_on_threshold` (20 W par défaut), *Allumé* au-dessus. En veille, le témoin s'allume et la ligne de puissance dit ce que coûte la veille ; allumé, l'écran montre une image tirée au hasard, ou celle choisie dans `screen_image`. Sans mesure, un `binary_sensor` en `state_entity`, un ping par exemple, dit seul *Allumé* ou *Éteint* ; l'interrupteur d'une prise dit seulement qu'il y a du courant, et une box en veille dit alors *En veille*. Ajoutez les lecteurs qui affichent quelque chose dessus, et la carte dit *Lecture*, *En pause* ou *Accueil*, avec l'application et le titre. Cinq modèles : télévision sur pieds, sur pied central ou murale, vidéoprojecteur, ordinateur. Regardez le logo qui rebondit assez longtemps, il finit par tomber dans un coin.

Une tablette murale qui affiche un tableau de bord a trois modèles à elle : à plat sur son support, dans un cadre en bois, ou en hauteur avec une barre lumineuse. Son interrupteur d'écran, ou la lumière que Kiosk Satellite donne pour lui, dit *Tableau de bord* ou *Écran éteint*, son économiseur *Économiseur d'écran* avec une horloge sur la vitre. Son câble ne pend que pendant la charge, sa caméra frontale s'allume quand elle voit quelqu'un, et sa batterie se place dans un coin. Sa capture d'écran, donnée en caméra, remplace le tableau de bord dessiné. Des boutons pour l'écran, l'économiseur, le rechargement de la page et le redémarrage de l'application apparaissent selon les entités données.

```yaml
type: custom:ha-appliance-card
appliance_type: screen
screen_layout: tv_wall
state_entity: switch.prise_tv
power_entity: sensor.prise_tv_power
power_on_threshold: 30
media_entity: media_player.lg_tv
media2_entity: media_player.apple_tv
```

```yaml
type: custom:ha-appliance-card
appliance_type: screen
screen_layout: tablet_frame
name: Tablette entrée
state_entity: switch.tablette_entree_screen
screensaver_entity: switch.tablette_entree_screensaver
charging_entity: binary_sensor.tablette_entree_plugged_in
motion_entity: binary_sensor.tablette_entree_motion
battery_entity: sensor.tablette_entree_battery
url_entity: sensor.tablette_entree_current_page
brightness_entity: number.tablette_entree_screen_brightness
reload_entity: button.tablette_entree_load_start_url
```

</details>

<details>
<summary><b>Réseau : switchs, serveurs, NAS et baies</b></summary>

Lu à partir de ce qu'il remonte. Son `state_entity`, un ping, le suivi du routeur ou un état, dit *En ligne* ou *Éteint*. Un trafic au-delà de 10 Mbit/s, un processeur chargé ou un disque au travail le mettent en *Activité* ; un problème, un disque en panne ou une température de 70 °C le mettent en *Alerte* : toutes les diodes passent au rouge et le ventilateur démarre et s'arrête. Un disque à surveiller le dit en orange. Ses lignes donnent le trafic, la charge, le volume et les ports. Dans l'éditeur, la carte trouve les mesures sur l'appareil et sur les appareils qui en dépendent, disques compris (Synology, UGREEN, Unraid, Glances). Cinq modèles : un switch de 8 à 32 ports, un serveur tour, un NAS de 1 à 8 baies, une baie, un routeur.

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-network-models.fr.webp" alt="Switchs de 8 à 32 ports et NAS de 1 à 8 baies">

```yaml
type: custom:ha-appliance-card
appliance_type: network
network_layout: nas
state_entity: device_tracker.nas
cpu_entity: sensor.nas_cpu_utilization_total
volume_entity: sensor.nas_volume_1_volume_used
download_entity: sensor.nas_download_throughput
disk1_entity: sensor.nas_drive_1_status
disk2_entity: sensor.nas_drive_2_status
```

</details>

### Sécheur de filament

<details>
<summary><b>Options</b></summary>

Un sécheur de filament vu de face, ses bobines côte à côte sur leurs rouleaux, aussi large que ce qu'il contient. *Séchage* d'après un interrupteur, une prise connectée (`power_entity`, au-dessus de 15 W) ou un capteur qui le dit.

| Option | Description |
|---|---|
| `spool_count` | Le nombre de bobines : `1`, `2` (défaut) ou `4`. |
| `spool_colors` | Leurs couleurs, en liste de valeurs hexadécimales comme `"#43a047"`. |
| `temperature_entity` / `humidity_entity` | En lignes et sur son écran. |
| `remaining_time_entity` | Le temps restant, pendant le séchage. |

</details>

### Atelier

<details>
<summary><b>Options</b></summary>

Un outil d'atelier sur une prise connectée est un `workshop_tool` : *Éteint*, *Prêt* tant que sa prise est allumée, au travail au-dessus de 20 W. La lame, le mandrin ou la broche tourne et les copeaux volent seulement pendant qu'il marche. Un compresseur dit *Remplissage*, un aspirateur cyclonique *Aspiration*, une CNC *Usinage*, une cabine de sablage *Sablage*, un poste à souder *Soudage*, un découpeur plasma *Découpe*, un touret ou une meuleuse à bande *Meulage*, une presse *Pressage*, les autres *En marche*.

Les outils de HACF #264 ont leur propre seuil quand `power_on_threshold` n'est pas réglé : 50 W pour une raboteuse et une presse, 30 W pour une scie à ruban et un touret, 40 W pour une meuleuse à bande, 15 W pour une scie à chantourner, 150 W pour un poste à souder et 300 W pour un découpeur plasma (tous deux tournent à vide sur leur ventilateur).

| Option | Outil | Description |
|---|---|---|
| `tool_layout` | tous | `compressor` (un compresseur sur sa cuve) \| `drill_press` (perceuse à colonne) \| `table_saw` (scie sur table) \| `miter_saw` (scie à onglet) \| `cnc` (une fraiseuse CNC de bureau) \| `lathe` (un tour à bois) \| `router_table` (table de défonceuse) \| `dust_extractor` (un cyclone sur son fût) \| `sandblaster` (une cabine de sablage) \| `planer` (une raboteuse-dégauchisseuse de table, d'après la Scheppach HMS 850) \| `band_saw` (scie à ruban) \| `scroll_saw` (scie à chantourner) \| `bench_grinder` (touret à meuler, deux meules, les étincelles sur la grosse) \| `belt_grinder` (meuleuse à bande, type 2x72) \| `press` (une presse d'atelier électro-hydraulique, son vérin qui descend) \| `welder` (un poste à souder inverter MMA, l'arc allumé) \| `plasma_cutter` (découpeur plasma, le jet à travers la tôle, les étincelles dessous). Sans lui, le nom le choisit (*compresseur*, *perceuse*, *scie*, *onglet*, *cnc*, *tour*, *aspiration*, *sablage*, *raboteuse*, *scie à ruban*, *chantourner*, *touret*, *meuleuse à bande*, *presse*, *poste à souder*, *plasma*, dans les langues de la carte), sinon `compressor`. |
| `tool_pressure_entity` | compresseur | La pression de la cuve : une ligne, et l'aiguille de son manomètre (bar jusqu'à 10, psi jusqu'à 150). Sans elle, l'aiguille monte et redescend pendant le remplissage. |
| `tank_color` | compresseur | La cuve : `red` (rouge, défaut : Einhell, Mecafer) \| `blue` (bleu : Abac, Scheppach) \| `yellow` (jaune : Kaeser, Stanley) \| `fir_green` (vert sapin : Bosch, Parkside) \| `grey` (gris : Hyundai, Prodiff) \| `black` (noir). |
| `tool_progress_entity` | CNC | La progression du travail en % : une ligne, et la pièce creusée jusque-là. |

```yaml
type: custom:ha-appliance-card
appliance_type: workshop_tool
tool_layout: table_saw
state_entity: switch.prise_scie
power_entity: sensor.prise_scie_puissance
```

</details>

### Autour de la maison

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `weight_goal_entity` / `weight_goal` | pèse-personne | L'objectif de poids, par un capteur ou un nombre (le capteur l'emporte) : une ligne *Objectif* avec ce qu'il reste à perdre ou à prendre, et *Objectif atteint* à moins d'une demi-unité. |
| `fat_ratio_entity` / `fat_mass_entity` | pèse-personne | La graisse, en % et en masse, sur une ligne *Graisse*. |
| `muscle_mass_entity` / `bone_mass_entity` | pèse-personne | Les masses musculaire et osseuse, en lignes. |
| `camera_layout` | caméra | `indoor` (caméra orientable) \| `tube` (Netatmo Welcome) \| `outdoor` (caméra sur batterie façon Arlo, sur son support mural) \| `dome` (au plafond) \| `doorbell` (sonnette vidéo) \| `trackmix` (caméra à double objectif qui suit les mouvements, façon Reolink TrackMix : sa boule pivote vers le mouvement, ses deux projecteurs s'allument la nuit) \| `intercom` (platine de rue audio) \| `intercom_video` (platine de rue avec sa caméra) \| `intercom_handset` (le combiné intérieur, qui tremble quand on sonne) \| `intercom_monitor` (le moniteur vidéo intérieur, allumé sur le visiteur quand on sonne). Sans réglage, un nom qui dit interphone, intercom ou portier est un interphone (un moniteur ou un combiné si le nom le dit, une platine vidéo si c'est une caméra), et une caméra avec un `ring_entity` ou un nom qui dit sonnette ou doorbell est une sonnette, une caméra intérieure Netatmo est un tube, un nom qui dit dôme un dôme, et un nom ou une marque qui dit extérieur, jardin, avant, arrière, Arlo ou spotlight une caméra extérieure. |
| `ring_entity` | caméra | Le bouton de la sonnette : un binary_sensor allumé pendant l'appui (le *visitor* de Reolink), ou une entité event (Ring, Nest, UniFi Protect), *On sonne* pendant 30 secondes après son dernier `ring`. L'anneau lumineux bat, puis une ligne *Dernier appel*. |
| `motion_entity` | caméra | Un capteur de mouvement : *Mouvement détecté* tant qu'il est actif, des ondes orange devant l'objectif, puis une ligne *Dernier mouvement*. Un compteur au-dessus de zéro (Frigate) vaut aussi mouvement, et une entité `event` (Nest, Ring) vaut mouvement pendant 30 secondes après son déclenchement. |
| `recording_entity` | caméra | Un capteur d'enregistrement, pour les intégrations dont l'entité caméra ne dit pas *recording*. |
| `night_entity` | caméra | Le mode infrarouge : la couronne de LED autour de l'objectif s'allume en rouge, et une ligne *Vision nocturne*. |
| `privacy_entity` | caméra | Un interrupteur de confidentialité (Reolink, Tapo) : activé, la caméra est *Désactivée*, tête baissée ou volet fermé. L'attribut `monitoring` de Netatmo fait de même. Mettez-le aussi en `toggle_entity` pour avoir un bouton. |
| `person_entity` / `vehicle_detection_entity` / `animal_entity` | caméra | Les détections IA de la caméra (Reolink, UniFi Protect, Frigate) : *Personne détectée*, *Véhicule détecté* ou *Animal détecté*, dans cet ordre, avec les ondes de mouvement. |
| `spotlight_entity` | caméra | Le projecteur : allumé, un faisceau tombe de la caméra et une ligne *Projecteur*. Un bouton sur la carte. |
| `siren_entity` | caméra | La sirène : activée, la carte dit *Sirène* en rouge et des ondes sonores partent de la caméra. Un bouton sur la carte. |
| `door_release_entity` | caméra | L'ouvre-porte d'un interphone ou d'une sonnette : un `button`, un `switch` ou un `script` donne un bouton *Ouvrir la porte* ; une `lock` ouvre sa propre fenêtre, pour qu'un appui par erreur ne déverrouille jamais une porte. |
| `tracking_entity` | caméra | Le suivi automatique (TrackMix) : une ligne *Suivi automatique* et un bouton. Sur une TrackMix, la boule suit le mouvement plus vite. |
| `pan_entity` / `tilt_entity` | caméra | La position panoramique et inclinaison d'une TrackMix (un `number` ou un capteur, lu entre son `min` et son `max`) : la boule s'y tourne. |
| `signal_entity` / `battery_entity` | caméra | Le signal Wi-Fi et la batterie, en lignes. Les attributs d'une caméra Arlo sont lus sans eux. |
| `lamp_layout` | lampe | `barrel_bar` (barrique transformée en bar, ouverte quand elle est allumée) \| `bulb` (ampoule) \| `bedside` (chevet) \| `floor` (lampadaire arc) \| `floor_tree` (lampadaire à spots orientables le long du pied) \| `light_bar` (colonne LED fine posée au sol près d'un mur, façon Hue Signe, #153) \| `light_bar_table` (la petite, posée sur un buffet) \| `torch` (halogène sur pied, la lumière monte) \| `pendant` (suspension) \| `ceiling` (plafonnier, un dôme contre le plafond) \| `ceiling_panel` (panneau LED plat au plafond) \| `ceiling_ring` (anneau LED suspendu au plafond) \| `strip` (ruban LED sous une étagère) \| `strip_cove` (dans une corniche, éclairant le plafond) \| `strip_plinth` (sous le socle d'une cuisine, éclairant le sol) \| `strip_baseboard` (le long de la plinthe, éclairant le mur) \| `strip_slats` (derrière des tasseaux muraux) \| `strip_sofa` (sous un canapé, qui éclaire le sol autour) \| `strip_tv` (sous un meuble TV suspendu, la télé posée dessus, #161) \| `spot` (spots encastrés) \| `spot_track` (spots sur rail, chacun orienté à sa façon) \| `spot_surface` (spots en saillie au plafond) \| `spot_updown` (applique cylindrique éclairant vers le haut et vers le bas) \| `panels` (panneaux façon Nanoleaf) \| `desk` (lampe de bureau) \| `wall` (applique sur un mur extérieur) \| `wall_lantern` (lanterne de galerie, la lanterne noire classique : vitres bombées sous un toit en pagode, sur son bras recourbé) \| `wall_porch` (bras carré noir juste sous le plafond d'un porche, sa moitié extérieure en cadre ouvert éclairé de l'intérieur, vu de dessous) \| `wall_globe` (globe opale sur un bras et une platine en laiton) \| `mirror_cabinet` (armoire de toilette à miroir, avec son éclairage) \| `candle` (bougies LED, leur flamme qui bouge) \| `tealight` (bougies chauffe-plat LED) \| `star_projector` (un projecteur d'étoiles ou de galaxie, sa nébuleuse au plafond, #181 ; une tête inclinée, façon Govee H6095) \| `star_ball` (une boule entre deux bras, façon Govee H6093, avec une aurore) \| `star_drum` (un tambour rond posé sur la tranche, façon Tuya ou BlissLights) \| `star_astronaut` (l'astronaute) \| `stair` (petites appliques au mur au-dessus des marches, #144) \| `stair_under` (un ruban sous le nez de chaque marche) \| `garden_spot` (projecteur sur piquet, éclairant un arbuste) \| `garden_tree` (spot au pied d'un arbre, éclairant son tronc et sa couronne par en dessous) \| `flood` (projecteur rectangulaire sur le mur de la maison, tourné vers le sol) \| `flood_pir` (projecteur LED avec son détecteur de mouvement dessous, vu de face) \| `bollard` (petite borne de jardin le long d'une allée) \| `string` (guirlande façon Twinkly) \| `curtain` (rideau lumineux dans une fenêtre) \| `icicle` (stalactites sous une gouttière) \| `festoon` (grosses ampoules en festons) \| `squares` (carrés de pixels façon Twinkly Squares) \| `hue_bulb` (ampoule Philips Hue E27) \| `hue_go` (Hue Go, la demi-sphère lumineuse) \| `hue_go_table` (Hue Go en lampe de table sans fil) \| `hue_bloom` \| `hue_iris` \| `hue_play` (deux barres Hue Play de chaque côté de la TV) \| `hue_twilight` \| `hue_calla` (borne de jardin) \| `hue_lily` (spot de jardin) \| `hue_welcome` (le grand projecteur Welcome ou Discover) \| `hue_being` (le plafonnier rond) \| `ikea_donut` (le donut en verre IKEA VARMBLIXT, posé sur un meuble) \| `ikea_donut_wall` (le même accroché au mur). Guirlande, rideau et stalactites scintillent une fois allumés, et avec un effet chaque ampoule prend sa teinte. Sans réglage, elle est lue dans le nom et le modèle : ruban, strip, WLED ou Govee donne un ruban (sous un meuble TV si le nom en cite un), Nanoleaf ou panneau des panneaux, chevet une lampe de chevet, bureau une lampe de bureau, halogène une torchère, Signe, colonne LED, light bar ou lampadaire d'angle une colonne LED (table ou buffet la petite), lampadaire ou arc un lampadaire (arbre, ou un lampadaire nommé avec 3 spots ou bras, un lampadaire à spots), spot ou GU10 des spots (rail ou track des spots sur rail, saillie ou surface des spots en saillie, haut/bas ou mur une applique haut/bas), suspension ou lustre une suspension, plafonnier ou plafond un plafonnier (anneau ou halo un anneau), panneau LED un panneau au plafond, projecteur, flood ou fluter un projecteur mural, applique, extérieur ou jardin une applique ; une Philips Hue Go, Bloom, Iris, Play, Twilight, Being, Calla, Lily, Welcome ou Discover donne son propre dessin, et une ampoule que le pont Hue appelle *Hue white lamp* ou *Hue color lamp* une ampoule Hue ; une ampoule sinon. |
| `light_color` | lampe | La couleur de la lumière quand la lampe n'en donne pas (une ampoule sur prise connectée) ou seulement du blanc (un variateur, un ruban en mode blanc ou température de couleur) : `"#2f6bff"`. Une lampe réglée sur une vraie couleur garde la sienne. Elle teinte le dessin et le halo sur la photo. |
| `stair_material` | lampe (escalier) | La matière des marches : `oak` (chêne clair, défaut), `walnut` (noyer), `white` (peint en blanc), `concrete` (béton), `black` (noir). |
| `stair_wall` | lampe (escalier) | `false` dessine l'escalier sans le mur derrière, directement sur le fond de la carte. Défaut `true`. |
| `sofa_color` | lampe (`strip_sofa`) | Le canapé : `grey` (gris, défaut), `beige`, `brown` (cuir marron), `anthracite`. |
| `cabinet_doors` | lampe (`mirror_cabinet`) | Les portes à miroir : `1`, `2` (défaut) ou `3`. |
| `cabinet_light` | lampe (`mirror_cabinet`) | L'emplacement de la lumière : `top` (défaut, un bandeau en haut des portes) ou `frame` (un fin bandeau à l'intérieur du cadre, sur les deux côtés et en haut, avec une niche ouverte en bas). Les deux éclairent la vasque par en dessous. |
| `cabinet_color` | lampe (`mirror_cabinet`) | L'armoire : `grey` (gris, défaut), `oak` (chêne, défaut avec `cabinet_light: frame`), `brown` (marron), `white` (blanc), `black` (noir). |
| `candle_color` | lampe (`candle`, `tealight`) | La cire d'une bougie ou la coupelle d'un chauffe-plat : `ivory` (défaut d'une bougie) \| `white` (défaut d'un chauffe-plat) \| `taupe` \| `silver` \| `grey` \| `anthracite` \| `black` \| `red` \| `green`, ou `#rrggbb`. |
| `shade_color` | lampe (`pendant`, Hue) | L'abat-jour : `green` (vert émaillé, défaut) \| `black` \| `white` \| `grey` \| `blue` \| `yellow` \| `red`. Une Hue Go Table, Bloom, Iris, Play ou Twilight : `white` ou `black` (la Play est noire par défaut), et `gold` pour l'Iris ; une Being : `white`, `black` ou `silver`. |
| `curtain_color` | bar tonneau | Le rideau devant le bar quand il est fermé : `grey` (défaut), `beige`, `red`, `blue`, `green`, `black`. |
| `mailbox_layout` | boîte aux lettres | `through` (traversante, vue de côté, une porte sur chaque face) \| `through_3d` (la même boîte en vue 3/4 : la porte côté rue avec sa trappe, sa serrure et sa plaque, les lettres posées au fond quand elle s'ouvre, la porte côté maison à l'arrière) \| `classic` (boîte sur poteau, vue de face). Sans réglage, un `back_door_entity` en fait une traversante. |
| `mailbox_color` | boîte aux lettres | En vue 3/4 : `anthracite` (défaut) \| `white` \| `grey` \| `green` \| `brown`. |
| `mailbox_front` | boîte aux lettres | `left` (défaut) \| `right` : le côté de la rue, pour une traversante. |
| `mail_count_entity` | boîte aux lettres | Un compteur de courrier. La pile dessine jusqu'à douze lettres, et le nombre est une ligne et un badge. |
| `parcel_count_entity` | boîte aux lettres | Un compteur de colis, à part des lettres : jusqu'à deux colis dessinés dedans, une ligne et un badge marron. Avec ces compteurs, la boîte n'a pas besoin de `state_entity`. |
| `mail_present_entity` | boîte aux lettres | Le courrier est-il dedans : on à l'arrivée, off une fois relevé (un `input_boolean` que vos automatisations basculent). À off, la boîte affiche *Vide*, sans lettre ni badge, quoi que dise encore un compteur du jour ; le nombre reste en ligne. |
| `front_door_entity` / `back_door_entity` | boîte aux lettres | Les contacts de la porte côté rue et de la porte côté maison : *Porte avant ouverte*, *Porte arrière ouverte*, la porte pivote et la lumière du jour entre, et une ligne pour chacune. |
| `tree_palette` | sapin de Noël | `multicolor` (défaut) \| `red_gold` \| `red_silver` \| `gold_silver` \| `blue_silver` \| `white_silver` \| `red_green` : les boules, les lumières, la guirlande, l'étoile, le cache-pot et les cadeaux. |
| `presents` | sapin de Noël | `auto` (défaut, des cadeaux sous le sapin les 24 et 25 décembre seulement) \| `show` \| `hide`. |
| `detector_layout` | détecteur | `smoke` (un détecteur de fumée au plafond) \| `co` (un détecteur de CO au mur, son écran en ppm) \| `leak` (un capteur de fuite au sol) \| `door` (contact de porte ou de fenêtre, ouvert ou fermé ; une fenêtre quand la classe d'appareil ou le nom le dit) \| `vibration` (capteur de vibration) \| `glass` (détecteur de bris de vitre). Non renseigné, la classe d'appareil le choisit (`smoke`, `carbon_monoxide` ou `gas`, `moisture`, `door`, `window`, `opening`, `garage_door`, `vibration`), ou le nom. Allumé, c'est une alarme : la fumée monte au plafond, l'écran du CO passe au rouge, l'eau goutte dans une flaque. |
| `detector_model` | détecteur | Le modèle dessiné pour un contact de porte (`sonoff`, `aqara`, `hue`, `thirdreality`, `ikea`), un capteur de vibration (`aqara`, `tuya`) ou un détecteur de bris de vitre (`ring`, `ajax`). Non renseigné, la marque dans le nom ou le modèle de l'appareil le choisit, sinon le premier. |
| `door_style` | détecteur | La porte sur laquelle est le contact : `wood` (par défaut, une porte en bois à panneaux) \| `glass_top` (la même, vitrée en haut) \| `glass` (une porte intérieure vitrée) \| `external` (une porte d'entrée anthracite, vue de l'intérieur où est le contact : sa poignée, sa serrure et le dos de la boîte aux lettres) \| `external_glass` (la même avec une bande de verre dépoli) \| `sliding_glass` (une baie vitrée coulissante, son vantail glissant vers la gauche) \| `sliding_wood` (une porte de grange coulissante sur son rail) \| `pocket` (une baie à galandage : un grand vantail qui rentre dans le mur) \| `garage` (une porte de garage sectionnelle, anthracite sauf `frame_color` contraire ; ouverte, elle est remontée au plafond) \| `gate` (un portail entre ses piliers, blanc ou anthracite avec `frame_color` ; un ou deux battants avec `gate_leaves`) \| `sliding_gate` (le même portail, qui coulisse sur le côté). Ouverte, une porte d'entrée ou une baie laisse entrer le jour. Non renseigné, une porte coulissante ou une baie, une porte de grange, ou un portail se lit dans le nom, coulissant aussi. |
| `gate_leaves` | détecteur | Avec `door_style: gate` : `1` (par défaut, un battant qui s'ouvre en grand) ou `2` (deux battants qui s'ouvrent par le milieu). |
| `gate_side` | détecteur | Avec `door_style: gate` ou `sliding_gate` : `left` (par défaut) ou `right`, le côté de la charnière du battant unique, ou le côté vers lequel coulisse le portail. |
| `window_style` | détecteur | La fenêtre sur laquelle est le contact : `casement` (un battant) \| `double` (deux battants, le droit s'ouvre) \| `sliding` (deux vantaux, celui de devant glisse à gauche) \| `small` (une petite fenêtre dans le mur) \| `tilt` (une fenêtre large et basse à soufflet, dont le haut bascule vers la pièce). En choisir une fait du contact une fenêtre. Non renseigné, une fenêtre se reconnaît à la classe `window` ou au nom, son style au nom (coulissante, deux battants, soufflet, petite, WC...), sinon un battant. |
| `frame_color` | détecteur | La menuiserie d'une fenêtre, d'une baie à galandage ou d'une porte de garage : `white` \| `anthracite`. |
| `vibration_entity` | détecteur | Sur un contact de porte ou de fenêtre, son capteur de vibration : une ligne *Vibration* ; secoué, la carte dit *Vibration détectée* et le battant tremble. |
| `photo_contact` | détecteur | Sur une porte en photo : son contact dessiné sur la photo, à gauche (`left`), à droite (`right`), en haut (`top`) ou en bas (`bottom`) de l'ouverture, le boîtier sur le cadre et l'aimant sur le battant, qui disparaît quand la porte s'ouvre ; ou entre deux vantaux, en haut (`middle`), une pièce sur chacun ; son voyant clignote quand il détecte. Le modèle est celui de `detector_model`. Aucun par défaut. |
| `photo_vibration` | détecteur | Sur une porte en photo avec un `vibration_entity` : le capteur de vibration dessiné dans un coin de l'ouverture, `top_left`, `top_right`, `bottom_left` ou `bottom_right` ; il tremble et lance ses traits quand il détecte, et part avec la porte quand elle s'ouvre. Aqara ou Tuya, selon le nom du capteur de vibration. Aucun par défaut. |
| `glass_break_entity` | détecteur | Sur un contact de porte ou de fenêtre, son détecteur de bris de vitre : une ligne *Bris de glace* ; déclenché, la carte passe au rouge et la vitre se fend. |
| `battery_entity` | détecteur | La pile, en % ou en capteur de pile faible : une ligne, et le voyant passe à l'orange à 20 % ou moins. |
| `tamper_entity` | détecteur | Le contact d'arrachement d'un capteur d'ouverture (Aqara, Ajax, Hue) : activé, la carte dit *Arraché* en rouge, le capteur pend de travers hors de son cadre, et une ligne. La porte garde son propre état. |
| `offline_alert` | détecteur | Détecteurs de fumée, CO, gaz et fuite seulement. Actif par défaut : tant que le détecteur est indisponible, la carte prend un cadre orange et un badge déconnecté, et l'état dit *Hors ligne* en orange avec depuis combien de temps (compté depuis le dernier redémarrage de Home Assistant s'il était déjà hors ligne à ce moment). Une vraie alarme reste en rouge. `false` garde l'aspect gris d'un appareil éteint. |
| `test_entity` | détecteur | Un bouton, script ou interrupteur qui lance le test de l'alarme : un bouton *Test* sur la carte. |
| `co_level_entity` | détecteur | Le taux de CO, sur l'écran du détecteur et en ligne. |
| `co_entity` | détecteur | L'alarme CO d'un détecteur combiné fumée et CO (par exemple Nest Protect), un capteur binaire (ou un capteur, dont la valeur s'affiche sauf s'il dit une alarme) : une ligne *Alarme CO*, et le détecteur de fumée donne l'alarme CO quand il se déclenche, même capteur de fumée hors ligne. Il fait de la carte un détecteur de fumée, sauf si sa classe d'appareil ou `detector_layout` dit CO ou fuite : il est alors ignoré. |
| `speaker_layout` | enceinte | `turntable` (platine vinyle avec son capot ; avec une `light_entity`, dessinée dans son meuble sous un ruban LED) \| `hifi` (micro-chaîne, l'ampli-lecteur CD entre ses deux enceintes, dont les membranes battent pendant la lecture) \| `dab_radio` (radio DAB+ de table dans son coffret en bois, la station à l'écran, l'heure sinon) \| `clock_radio` (radio-réveil, l'heure en segments rouges, son voyant radio allumé pendant la lecture) \| `cd_player` (lecteur CD, tiroir sorti avec un disque à l'arrêt) \| `cassette_deck` (platine cassette, les bobines qui tournent et les vumètres qui dansent pendant la lecture) \| `jukebox` (jukebox années 70 ; sur une prise, régler `power_on_threshold` entre sa consommation au repos et en lecture) \| `smart` (HomePod) \| `homepod_mini` \| `sonos_one` \| `sonos_era100` \| `sonos_era300` \| `sonos_move` \| `soundbar` (Sonos Arc ou Beam, sous sa télé) \| `bose_wave` (Wave SoundTouch) \| `bose_500` (Home Speaker 500) \| `bose_soundlink` (SoundLink Flex) \| `bose_soundbar` (Smart Soundbar, sous sa télé) \| `sonos_five` \| `sonos_play` \| `sonos_roam` \| `sonos_ray` (sous sa télé) \| `sonos_amp` \| `sonos_port` \| `bose_ultra` (Lifestyle Ultra) \| `bose_portable` (Portable Smart Speaker) \| `bose_amp` (Music Amplifier) \| `focal_bird` (Focal Bird sur son trépied) \| `focal_od6` (enceinte extérieure Focal 100 OD6 sur son étrier) \| `denon_avr` (ampli home cinéma Denon : son écran affiche la source et le mode son, le bouton de volume tourne avec le volume) \| `avr` (tout autre ampli audio-vidéo, Yamaha, Onkyo, Pioneer..., la même façade sans marque) \| `wiim_amp` (un WiiM Amp, son bouton affichant lecture ou pause) \| `smart_clock` (un Lenovo Smart Clock, l'heure sur son écran, ou ce qui joue) \| `bookshelf` \| `subwoofer` (caisson de basses seul, dont la membrane bat pendant qu'il marche ; sur une prise, allumé vaut en marche) \| `sonos_sub` (Sonos Sub, ses haut-parleurs qui pompent dans sa fente) \| `yamaha_sub` (Yamaha NS-SW700, le son qui s'échappe de son socle) \| `focal_cub` (Focal Cub, un cube laqué sur de petits pieds, le son qui sort de son évent en façade) \| `echo_dot` \| `echo_dot_max` \| `nest_mini` \| `voice_pe` (Home Assistant Voice Preview Edition, son anneau lumineux suivant l'assistant). Non renseigné, il se lit dans le nom, puis dans le modèle de son appareil : HomePod mini, Era 100, Era 300, Move, Five, Play, Roam, Ray, Amp, Port, Arc, Beam, Lifestyle Ultra, Portable, Music Amplifier, Echo Dot Max, Wave, SoundLink, Flex, une autre Bose ; chaîne hi-fi, DAB, radio, radio-réveil, lecteur CD, platine cassette ou K7, en français, anglais, allemand, espagnol, italien ou néerlandais. L'état est un `media_player` : le titre, l'artiste, la source et le volume sont des lignes. Sur une simple prise connectée (`power_entity`), elle joue à partir de 3 W (`power_on_threshold`), attend en dessous et est éteinte quand elle ne consomme rien. |
| `speaker_color` | enceinte | `white` \| `black` \| `silver` \| `yellow` \| `orange` \| `blue`, chaque modèle dans les couleurs où il est vendu : un HomePod blanc ou minuit, une Nest Mini blanche, noire ou bleue, un HomePod mini dans les cinq, une Sonos blanche ou noire, une Bose 500, Portable ou Wave argent ou noire, une Lifestyle Ultra noire ou sable (`white`), un Echo Dot anthracite, blanc ou bleu, un Echo Dot Max blanc ou noir, une SoundLink noire, blanche ou bleue, une Focal Bird ou 100 OD6 blanche ou noire, un ampli Denon noir ou argent. Sans elle, une couleur dans le nom la choisit (un HomePod nommé *blanc*), puis `illustration_color` ; sinon chaque modèle a la sienne. |
| `soundbar_tv` | enceinte (`soundbar`, `bose_soundbar`, `sonos_ray`) | `false` dessine la barre de son sans la télé au-dessus, posée sur un buffet (#162). `true` par défaut. |
| `soundbar_sub` | enceinte (`soundbar`, `bose_soundbar`, `sonos_ray`) | `true` ajoute un caisson de basses par terre à côté, dont la membrane bouge pendant la lecture. |
| `media_entity` | enceinte, boîtier TV | Un second lecteur multimédia du même appareil, quand son intégration le coupe en deux : un ampli Denon ou Marantz donne sa source, son mode son et son volume, son entité HEOS ce qu'il joue. Le second donne la lecture, le titre et l'artiste ; `state_entity` garde le reste. Sur un boîtier TV lu par sa télécommande ou sa prise, son lecteur donne ce qui est joué, l'appli, le volume et la lecture ou la pause. Un lecteur sur l'entrée de l'appareil lui-même (une Bose Wave sur son CD, sa radio ou son AUX) dit seulement qu'il est allumé : la carte affiche alors *Source locale*. |
| `alarms_entity` / `timers_entity` / `alarm_volume_entity` | enceinte | Les alarmes et minuteurs d'une enceinte Google Home, tirés des capteurs de [ha-google-home](https://github.com/leikoilja/ha-google-home), et le volume des alarmes en curseur. Une ligne par alarme (son heure, ses jours et son étiquette, l'icône allumée quand elle est réglée, estompée quand elle est désactivée) et par minuteur (son étiquette ou sa durée, le temps restant en barre et en compte à rebours). Un appui arme la ligne, un second dans les trois secondes supprime l'alarme ou le minuteur. L'éditeur les trouve quand ils portent le nom de l'enceinte (`media_player.chambre` et `sensor.chambre_alarms`) ; ils sont sur un appareil à part, sinon il faut les choisir. |
| `satellite_entity` / `mic_mute_entity` / `timer_ringing_entity` | enceinte (`voice_pe`) | L'`assist_satellite` d'un Home Assistant Voice PE, son interrupteur *Mute* et son interrupteur *Timer ringing*. L'anneau lumineux bouge comme le vrai : il tourne pendant l'écoute, respire pendant la réflexion, tourne dans l'autre sens pendant la réponse, clignote quand un minuteur sonne, avec un point rouge près de chaque micro coupé. L'assistant a sa ligne, le micro un bouton, et un minuteur qui sonne un bouton qui l'arrête. Sa `timer_list` en `timers_entity` dit combien de minuteurs tournent. L'éditeur les trouve sur l'appareil de l'enceinte ou d'après son nom. |
| `console_layout` | console de jeu | `ps1` \| `ps2` \| `ps3` \| `ps4` \| `ps4_pro` \| `ps5` \| `xbox` \| `xbox_360` \| `xbox_one` \| `xbox_series_x` \| `xbox_series_s` \| `switch` \| `switch_2` \| `switch_lite` \| `ps_vita` \| `nes` \| `snes` \| `n64` \| `gamecube` \| `wii` \| `megadrive` \| `arcade_bartop` (borne d'arcade de table) \| `arcade_upright` (borne d'arcade debout) \| `pincab` (flipper virtuel) \| `racing_sim` (simulateur de course vu de derrière son baquet noir sur son châssis, sa barre de harnais et ses sangles : la route défile sur ses trois écrans et le volant tourne en course, les écrans montrent le menu quand il est allumé ; sur une prise qui consomme, il est en course). Non renseigné, il se lit dans le nom (PS4 Pro, Series S, Switch Lite, N64...), une marque seule dessinant sa dernière console. L'état est un `media_player` (PlayStation Network, Xbox, l'intégration PS4), le statut en ligne de PlayStation Network, une prise connectée, ou tout ce qui s'allume et s'éteint : *En jeu* pendant une partie, *Allumée* dans ses menus, *Mode repos* en veille, *Éteinte*. Des étincelles montent pendant le jeu, sa lumière est allumée en marche et orange au repos. |
| `game_entity` | console de jeu | Le jeu en cours, quand l'état ne le dit pas (le capteur *Lecture en cours* de PlayStation Network). Sans lui, le titre du lecteur. |
| `system_entity` / `image_entity` | borne d'arcade, pincab | Le système émulé, en ligne, et l'image du jeu, affichée sur l'écran de la borne pendant une partie (capteur *System* et image *Gamepic* de Recalbox) ; sur un pincab, le fronton de la table sur l'écran du haut. Sans image, l'écran enchaîne trois petits jeux. Sur une prise seule, la borne est au menu : seul `game_entity` dit qu'un jeu tourne. |
| `arcade_color` / `arcade_p1_color` / `arcade_p2_color` | borne d'arcade, pincab | Le jonc (`blue` par défaut, `purple` sur un pincab, où il éclaire aussi le décor latéral, `red`, `green`, `yellow`, `orange`, `purple`, `white`, `black`) et les boutons et le joystick de chaque joueur (`green`, `blue`, `red`, `yellow`, `orange`, `purple`, `white`). |
| `playtime_entity` / `playtime_left_entity` | console de jeu | Le temps de jeu du jour et le temps restant, tels qu'un contrôle parental les compte (Contrôle parental Nintendo Switch), en lignes. |
| `streamer_layout` | boîtier de streaming | `apple_tv` \| `fire_tv_cube` \| `fire_tv_stick` \| `google_tv_streamer` \| `chromecast` \| `shield` (le tube) \| `shield_pro` \| `roku` \| `mi_box` (Xiaomi TV Box) \| `freebox` (Freebox Player) \| `decoder` (le décodeur d'un opérateur : Orange, Bouygues, SFR...) \| `bluray` (lecteur Blu-ray) \| `dvd` (lecteur DVD) \| `vhs` (magnétoscope VHS, 12:00 qui clignote en veille, les bobines qui tournent sur son afficheur pendant la lecture) \| `box` (n'importe quel boîtier Android TV) \| `stick` (n'importe quelle clé HDMI, une clé Roku en violet). Non renseigné, il se lit dans le nom, puis dans la marque et le modèle de l'appareil (une Apple TV nommée d'après sa pièce, un Fire TV par son code de modèle Amazon). L'état est un `media_player` (Apple TV, Android TV Remote, Android TV / Fire TV par ADB, Google Cast, Roku, Kodi, le boîtier d'un opérateur), sa `remote`, une prise connectée ou n'importe quoi d'allumé ou d'éteint : *Lecture*, *En pause*, *Accueil*, *En veille* ou *Éteint*. Lignes : l'appli (son nom, ou son paquet changé en nom), le titre, la série avec sa saison et son épisode ou l'artiste, la chaîne, la source, le temps restant et le volume. Pendant la lecture, la tuile de l'appli flotte au-dessus du boîtier, à ses couleurs (Netflix, YouTube, Disney+, Prime Video, Apple TV, Plex, Spotify, myCANAL, Kodi et d'autres). Avec une prise connectée, `power_entity` dit allumé (4 W ou plus par défaut, `power_on_threshold`), en veille ou éteint. |
| `app_entity` | boîtier de streaming | L'appli en cours, quand le lecteur ne la donne pas (l'appli courante d'une Android TV par ADB, un capteur). |
| `climate_sensor_layout` | capteur de température | `disc` (Sonoff SNZB-02P, ZG-227Z) \| `square` (SNZB-02) \| `cushion` (Aqara) \| `stick` (TH01) \| `lcd_stand` (SNZB-02D) \| `lcd_probe` (SNZB-02LD, SNZB-02WD) \| `lcd_round` (Tuya TS0201) \| `co2_eink` (Aranet4, son écran e-ink) \| `co2_box` (AirGradient ONE, sa rangée de LED) \| `co2_netatmo` (station intérieure Netatmo, sa rainure lumineuse) \| `co2_netatmo_module` (module intérieur supplémentaire Netatmo) \| `switchbot_co2` (SwitchBot Meter Pro CO₂) \| `switchbot_pro` (Meter Pro) \| `switchbot_meter` (Meter) \| `switchbot_plus` (Meter Plus) \| `switchbot_outdoor` (Indoor/Outdoor Meter). Sans cette option, il se lit dans le nom et le modèle de l'appareil (Aranet, AirGradient, Netatmo, SwitchBot) ; un capteur de CO₂ sans autre indice prend `co2_eink`, les autres `disc`. |
| `co2_entity` | capteur de température | Le CO₂ en ppm : il fait du capteur un capteur de CO₂. L'état devient *Air sain* (vert), *Aérer conseillé* (orange) ou *Aérer maintenant* (rouge, qui clignote), et le CO₂ une ligne. Inutile quand l'entité d'état est déjà le CO₂ (`device_class: carbon_dioxide`) : la température passe alors dans `temperature_entity`. |
| `co2_warning` / `co2_alert` | capteur de température | Les seuils du CO₂ en ppm : orange au-dessus de `co2_warning` (1000 par défaut), rouge au-dessus de `co2_alert` (1500 par défaut). |
| `temperature_entity` | capteur de température | La température, en ligne et sur l'écran, quand l'état est le CO₂. |
| `netatmo_color` | capteur de température | La couleur d'une station ou d'un module Netatmo : `aluminium` (défaut) \| `sand` \| `mint` \| `graphite`. |
| `blanket_layout` | couverture chauffante | `bed` (défaut, sur un lit, ses deux côtés séparés quand un second est donné) \| `throw` (un plaid plié). |
| `blanket_color` | couverture chauffante | `cream` (défaut) \| `grey` \| `navy` \| `red` \| `sage` \| `white`, ou `#rrggbb`. |
| `heat_level_entity` | couverture chauffante | Son niveau, un `number` (de 1 à 10 le plus souvent) ou un `select` ; l'entité d'état est le niveau quand elle en est un. Affiché sur l'écran de la télécommande. |
| `zone_2_entity` / `heat_level_2_entity` | couverture chauffante | Le second côté d'une couverture double, chauffé à part : son interrupteur et son niveau. |
| `remaining_time_entity` / `remaining_time_2_entity` | couverture chauffante | Quand elle s'éteint d'elle-même : un `timer`, un temps restant ou une date. |
| `blanket_controls` | couverture chauffante | Boutons moins et plus pour le niveau (un `number`, un `input_number` ou un `select`), et un appui sur le niveau d'un côté ouvre son curseur (`true` par défaut). |
| `seat_heat_entity` | WC lavant | Son siège chauffant : un interrupteur, un `climate`, un nombre ou une liste. Une ligne, le siège qui rougeoie quand il chauffe. |
| `lid_entity` / `presence_entity` | WC lavant | Son abattant (un `cover`, un interrupteur ou un capteur), ou quelqu'un devant (un détecteur de présence ou de mouvement) : l'abattant se lève. |
| `light_entity` | WC lavant | Sa veilleuse, bleue sur le sol et dans la cuvette. Une ligne. |
| `gas_layout` | bouteille de gaz | `5kg` \| `11kg` (défaut) \| `33kg`, les bouteilles de propane européennes. Sans valeur, d'après `gas_capacity` ou le nom. |
| `gas_color` | bouteille de gaz | `grey` (défaut ; `red` pour une 33 kg) \| `red` \| `green` \| `blue` \| `yellow` \| `white`, ou `#rrggbb`. |
| `gas_capacity` | bouteille de gaz | Le gaz que contient une bouteille pleine, en kg (5, 11 ou 33 selon sa taille) : le gaz restant se calcule d'après le niveau, ou le niveau d'après le gaz restant. |
| `gas_low` / `gas_critical` | bouteille de gaz | Les niveaux en % sous lesquels elle affiche *Bas* (orange, 20 par défaut) et *Presque vide* (rouge, 10 par défaut). |
| `level_entity` / `remaining_entity` / `liquid_height_entity` | bouteille de gaz | Son niveau en %, le gaz restant en kg et la hauteur du liquide, en lignes ; le niveau ou le gaz restant peut être son état. |
| `bbq_layout` | thermomètre de cuisson | `igrill_mini` (Weber iGrill Mini, une sonde) \| `igrill` (iGrill 2 et 3) \| `meater` (un MEATER et son bloc) \| `typhur` (un Typhur Sync et sa base à écran) \| `display` (un boîtier à écran : Inkbird, ThermoPro). |
| `probe_entity` ... `probe_4_entity` | thermomètre de cuisson | Jusqu'à quatre sondes ; l'entité d'état est la première quand `probe_entity` est absent. Chacune a sa cible, `probe_target_entity` ... `probe_4_target_entity` ou un nombre, `probe_target` ... `probe_4_target`. |
| `ambient_entity` | thermomètre de cuisson | La température du barbecue (l'ambiante d'un MEATER), en ligne. |
| `probe_area_1_entity` ... `probe_area_5_entity` | thermomètre de cuisson | Les zones le long d'une sonde qui en mesure plusieurs (Typhur Sync) : une barre colorée sous le dessin, et une ligne. |
| `cook_state_entity` | thermomètre de cuisson | Ce que le thermomètre dit de la cuisson (*cooking*, *resting*, *done*) : *Repos* tient même quand la viande dépasse sa cible hors du feu. Sans elle, l'état se lit dans les températures. |
| `elapsed_time_entity` | thermomètre de cuisson | Le temps de cuisson écoulé, en ligne. |
| `base_battery_entity` | thermomètre de cuisson | La batterie de la base, en ligne, signalée à 20 % et moins. |
| `bbq_controls` | thermomètre de cuisson | Une cible dans un `number` ou un `input_number` se règle depuis la carte : boutons moins et plus, et un appui sur la ligne de la sonde ouvre un curseur, envoyé au relâchement ; son minimum, son maximum et son pas sont respectés. `false` les masque. |
| `cover_layout` | volet | `shutter` (volet roulant avec son coffre) \| `blind` (store enrouleur intérieur) \| `zebra` (store jour-nuit, dit aussi zébra ou duo : des bandes opaques et des bandes voilées qui laissent passer la lumière, et qui se referment en une seule toile dans les 5 derniers %, ou avec l'orientation d'un store qui en donne une) \| `venetian` (store vénitien) \| `raffstore` (brise-soleil orientable extérieur) \| `pergola` (pergola bioclimatique adossée, ses lames qui tournent) \| `awning` (store banne) \| `curtain` (rideau sur rail motorisé) \| `bed` (sommier de lit électrique vu de profil, façon Tempur Ergo ou Ergomotion : la position dit de combien la tête est relevée, de *À plat* à *Relevé*) \| `recliner` (fauteuil relax électrique de profil : son dossier s'incline et son repose-pieds sort avec la position, de *Droit* à *Incliné*) \| `desk` (bureau assis-debout façon IKEA Idasen ou Flexispot : son plateau monte sur ses pieds télescopiques avec la position, *Assis* sous 50 %, *Debout* au-dessus). Sans cette option, il se lit dans la classe de l'appareil (`shutter`, `blind`, `shade`, `awning`, `curtain`), dans le nom (lit électrique, fauteuil relax, bureau assis-debout, pergola, store banne, brise-soleil, vénitien, jour-nuit ou zébra, rideau) et dans l'orientation des lames : un store qui s'oriente est vénitien, un volet qui s'oriente un brise-soleil. Une porte de garage, un portail ou une porte ne sont pas des volets. L'état est un `cover` : position (`current_position`), orientation (`current_tilt_position`), *Ouverture* et *Fermeture* animées, et trois boutons (ouvrir, stop, fermer) selon ce que l'appareil sait faire. Une pergola lit ses lames dans l'orientation, sinon dans la position ; un store banne se dit *Déployé* ou *Replié*. |
| `cover_color` | volet | La couleur du tablier, des lames, du cadre de la pergola, du coffre, du sommier d'un lit ou du plateau d'un bureau : `white` \| `grey` \| `anthracite` \| `black` \| `beige` \| `wood` \| `brown`, ou `#rrggbb`. |
| `curtain_opening` | volet | Le sens d'ouverture d'un rideau : `center` (deux pans par le milieu, par défaut) \| `left` \| `right` (un seul pan qui se replie de ce côté). |
| `fabric_color` | volet | La toile d'un store enrouleur, les bandes opaques d'un store jour-nuit, la toile d'un store banne, d'un rideau, le matelas d'un lit ou le revêtement d'un fauteuil relax : `white` \| `ecru` \| `linen` \| `grey` \| `anthracite` \| `blue` \| `petrol` \| `terracotta` \| `green`, ou `#rrggbb`. |
| `fabric_stripes` | volet | Store banne : toile rayée (défaut) ou unie (`false`). |
| `cover_wall` | volet | `false` dessine le volet ou le store sans le mur, la façade ou la terrasse derrière, directement sur le fond de la carte. Défaut `true`. |
| `cover_drag` | volet | Un volet, un store, des lames, un store banne ou un rideau qui accepte une position se glisse sur son dessin : de haut en bas, ou de côté pour un rideau ; relâché, il part à cette position (#155). `false` le désactive. Pas sur une pergola. |
| `illustration_image` | volet, détecteur, lave-linge, sèche-linge, écran, lampe | Votre photo à la place du dessin : un chemin comme `/local/volet.jpg` (un fichier de `/config/www/`), une adresse web, ou une photo importée depuis l'éditeur (*Importer une photo*, gardée par Home Assistant). Prenez-la de face, volet ouvert, porte fermée, porte de garage ou portail ouvert (ils sont dessinés par-dessus la photo, comme le tablier du volet), lave-linge éteint porte fermée, écran éteint, lampe éteinte. |
| `illustration_image_open` | détecteur (porte, fenêtre, portail, garage), volet (roulant, store) | Une deuxième photo, prise ouverte, l'autre étant prise fermée : votre propre portail, coupé dans la première à `illustration_area`, glisse, pivote ou remonte devant la deuxième, à la place de celui qui est dessiné ; votre propre volet roulant ou store descend devant la deuxième jusqu'à sa position, son tablier coupé dans la première. Prenez les deux du même endroit, avec le même cadrage. |
| `illustration_image_crop` | volet, détecteur, lave-linge, sèche-linge, écran, lampe | La partie de la photo affichée, `[x, y, largeur, hauteur]` en % de la photo, au format du dessin. Sans cette option, la photo remplit le dessin depuis son milieu. L'éditeur l'écrit quand vous faites glisser et zoomez la photo. |
| `illustration_image_ratio` | volet, détecteur, lave-linge, sèche-linge, écran, lampe | Le format de la photo, largeur sur hauteur : `8/9` (celui du dessin, par défaut), `1/1`, `4/3`, `16/9`, `5/2`, ou un nombre comme `1.9`, jusqu'à `3.2`. Une photo prise en largeur, un portail par exemple, se voit alors en entier, sur 240 px de large au plus. L'éditeur prend celui de la photo quand vous l'importez. |
| `illustration_area` | volet, détecteur, lave-linge, sèche-linge, écran, lampe | L'endroit où ça bouge sur la photo, `[x, y, largeur, hauteur]` en % du dessin : la fenêtre, pour que le tablier, la toile ou les lames d'un volet y descendent selon la position ; la porte, la fenêtre, la porte de garage ou le portail, qui s'y ouvre comme le vrai (battant, coulissant, qui remonte ; une porte de garage ou un portail y est dessiné, qui se ferme et s'ouvre sur la photo) ; le hublot, où le tambour est dessiné et tourne pendant le cycle ; l'écran, où s'affiche son image ; l'ampoule d'une lampe, où sa lumière brille à sa couleur, baisse avec elle et éclaire toute la photo. Jusqu'à quatre, en liste de listes : une fenêtre vue de l'intérieur, une zone par vantail, garde son montant central devant le volet. L'éditeur l'écrit quand vous déplacez les cadres en pointillés (*Ajouter une zone* coupe le premier en deux). |
| `light_entity` | enceinte | Le ruban LED au-dessus d'une platine vinyle (`speaker_layout: turntable`) : la platine est dessinée sur un plateau tiré de son meuble, le ruban éclairant la niche dans sa couleur. Ou l'anneau (*LED Ring*) d'un Voice PE (`speaker_layout: voice_pe`), dessiné dans sa couleur. Une ligne et un bouton. |
| `light_entity` | volet | La lumière sous une pergola : allumée, un halo descend de sous les poutres et éclaire la terrasse, à la couleur de l'ampoule ; sous un lit électrique, elle éclaire le sol. Une ligne et un bouton. |
| `foot_entity` / `massage_entity` | volet (lit) | La partie jambes d'un lit électrique, un second `cover` ou un `number` en %, qui relève le genou ; son massage, un interrupteur, une liste ou un nombre, le matelas qui vibre tant qu'il tourne. Chacun en ligne. |
| `desk_height_entity` | volet (bureau) | Le capteur de hauteur d'un bureau assis-debout (celui de l'IKEA Idasen en mètres, les autres en cm ou en pouces) : une ligne *Hauteur* et le chiffre sur sa télécommande. Sans lui, la télécommande affiche la position. |
| `presets` | volet | Jusqu'à 4 boutons, scripts ou scènes en boutons ronds sous le dessin, comme les flèches. Sous la forme `{ entity, label?, icon? }` ou d'un simple identifiant, comme `corner_entities`. Sans `icon`, un préréglage montre son numéro, de 1 à 4, comme le clavier d'un bureau. L'étiquette s'affiche au survol et est lue à voix haute, à défaut le nom de l'entité. Pour les positions Assis / Debout d'un bureau, un lit ou un fauteuil. |
| `cover_buttons` | volet | `arrows` \| `presets` \| `both` : les flèches haut / stop / bas, les préréglages, ou les deux. `both` dès que `presets` est défini, `arrows` sinon : une carte sans préréglage ne change pas. `show_controls: false` masque tout. |
| `state_entity` d'un pousse-bouton | pousse-bouton | Son interrupteur (Fingerbot sur Zigbee2MQTT, ZHA, Tuya, Tuya BLE, LocalTuya ; Bot de SwitchBot) ou son bouton (SwitchBot Cloud, un Bot en mode appui). En mode appui le bras appuie puis remonte (*Appui*), en mode interrupteur il reste baissé tant qu'il est allumé (*Enfoncé*, *Relâché*). Un bouton affiche *Appui* quelques secondes après un appui, puis une ligne *Dernier appui*. |
| `fingerbot_layout` | pousse-bouton | `plus` (Fingerbot Plus : Tuya, Adaprox, MOES, Zemismart, son pavé tactile sur le dessus) \| `switchbot` (SwitchBot Bot) \| `classic` (le premier Fingerbot, plus fin). Sans lui, un nom avec SwitchBot ou `bot` dessine le Bot, Adaprox sans Plus le premier modèle, le reste le Plus. |
| `fingerbot_color` | pousse-bouton | `white` (par défaut) \| `black`, pour le SwitchBot Bot noir. |
| `valve_layout` | vanne | `aqara` (Aqara Valve Controller T1, par défaut) \| `tuya` (la capsule Tuya vendue sous de nombreux noms : MOES, Zemismart, Avatto...). Sans choix, lu dans son nom. |
| `valve_fluid` | vanne | `water` (par défaut) \| `gas`, lu sur la classe d'appareil `gas` ou le nom. Le tuyau prend la couleur de son fluide, comme dans une maison : bleu pour l'eau (tube PE EN 12201, PER d'eau froide), jaune pour le gaz (tube PE EN 1555). Ses flèches avancent tant que la vanne est ouverte. |
| `valve_handle_color` | vanne | `red` (par défaut) \| `blue` \| `yellow` (par défaut sur une vanne de gaz) \| `black`. |
| `leak_entity` | vanne | Un détecteur de fuite : déclenché, c'est l'alarme de la carte et la vanne goutte, quoi qu'elle dise. |
| `rack_layout` | séchoir | `box` (caisson dont la façade se rabat sur ses barres, par défaut) \| `accordion` (bras en accordéon sous une étagère) \| `frame` (cadre en bois qui bascule du mur). |
| `rack_color` | séchoir | `white` \| `wood` \| `black`. Par défaut blanc pour le caisson et l'accordéon, bois pour le cadre. |
| `outlets` | multiprise | Jusqu'à 6 prises, en `{ entity, power_entity?, name? }` : l'interrupteur de la prise, sa puissance et son nom. Une prise laissée vide (`{}` ou `''`) garde sa place, les suivantes restent où elles sont sur la multiprise. Une prise sans `power_entity` prend `sensor.<interrupteur>_power` s'il existe. Sans liste, l'entité d'état est la seule prise. Avec une liste, pas besoin de `state_entity` : quatre prises séparées peuvent former une multiprise. |
| `usb_entity` | multiprise | L'interrupteur de ses ports USB, dessinés à son bout. |
| `strip_layout` | multiprise | `shelly` (Power Strip 4 de Shelly, blanche, ou noire avec `illustration_color: black`) \| `classic` (multiprise simple avec interrupteur lumineux, par défaut) \| `plug` (une prise connectée seule dans sa prise murale, son anneau vert, jaune dès 1000 W, rouge dès 2000 W, comme sur une Shelly Plug S). Sans réglage, un nom contenant Shelly choisit `shelly`, et une prise seule nommée comme une prise (*prise*, *plug*, *Steckdose*, *enchufe*, *presa*, *stekker*, Shelly Plug, Tapo P110...) choisit `plug`. |
| `strip_orientation` | multiprise | `vertical` (par défaut) \| `horizontal`. Debout, chaque prise a son nom et son état en face, dans une pastille allumée quand la prise l'est ; un appui sur la prise ou sur sa pastille l'allume ou l'éteint, et les prises n'ont pas de ligne sous le dessin (le total reste). Couchée, la multiprise affiche une ligne par prise sous le dessin. |
| `bot_mode_entity` | pousse-bouton | Son mode : le select de Zigbee2MQTT et de Tuya BLE (`click`, `switch`, `program`), en ligne. L'attribut `switch_mode` de SwitchBot est lu sans lui. |
| `lower_entity` / `upper_entity` / `sustain_entity` | pousse-bouton | Ses courses basse et haute et sa durée d'appui, en lignes. |
| `reverse_entity` / `touch_entity` | pousse-bouton | Ses interrupteurs sens inversé et tactile, en lignes *Oui* / *Non* ; l'anneau du pavé tactile s'allume en bleu quand le tactile est actif. |
| `plug_entity` / `power_entity` / `charging_entity` | pousse-bouton | Ce qui le recharge : l'interrupteur de la prise (un bouton *Charge*), sa puissance (*En charge* à partir de 0,5 W, *Chargé* à 100 %) ou un capteur de charge. Avec la prise seule, allumée veut dire en charge jusqu'à ce que la batterie lise 100 %. Le câble USB-C et un éclair sont dessinés pendant la charge. |
| `battery_entity` | pousse-bouton | Sa batterie, en ligne et en jauge dans le coin ; à 20 % ou moins, *Batterie faible* et sa lumière clignote en rouge. Un attribut `battery_level` est lu sans lui. |
| `humidity_entity` / `battery_entity` | capteur de température | L'humidité et la pile, en lignes et sur l'écran des modèles qui en ont un. La ligne de pile passe à l'orange à 20 % ou moins. |
| `spots` | lampe | Le nombre de spots dessinés, de 1 à 5, pour `spot`, `spot_track` et `spot_surface`, ou de suspensions pour `pendant`, ou de têtes pour `floor_tree`, ou d'appliques pour `stair` (trois sans réglage), ou de bougies pour `candle` et `tealight`. Sans réglage, un groupe de lumières dessine un spot par lumière, jusqu'à cinq. |
| `motion_entity` | lampe | Le détecteur de mouvement d'un projecteur : une ligne, et le détecteur s'allume en rouge avec des ondes quand il détecte. |
| `timer_entity` | lampe | Un `select` de durées (un minuteur d'extinction) : une pastille qui montre celle choisie et ouvre la liste. |
| `show_brightness` | lampe | Un curseur de luminosité à la place de sa ligne. Présent d'office pour un projecteur d'étoiles ; `true` l'ajoute aux autres lampes, `false` garde la ligne. |
| `show_effects` | lampe | La ligne de l'effet ouvre le menu des effets de la lumière (`effect_list`). Présent d'office pour un projecteur d'étoiles ; `true` l'ajoute aux autres lampes. |
| `show_color` | lampe | `true` ajoute une ligne avec la couleur du moment. Un appui ouvre le choix de la couleur dans la carte : des couleurs et des blancs à toucher, puis la teinte et la saturation. Seulement quand la lampe est allumée, et pour une lumière qui accepte une couleur. |
| `scene_entity` / `diy_scene_entity` | lampe | Un `select` de scènes, et un de vos propres scènes (Govee) : une ligne chacun, qui ouvre la liste. |
| `music_entity` | lampe | L'interrupteur du mode musique : un bouton quand la lampe est allumée, et les rayons du projecteur d'étoiles pulsent. |
| `laser_entity` | lampe | L'interrupteur des étoiles laser : un bouton, et les étoiles quittent le dessin quand il est éteint. |
| `rotation_entity` | lampe | La vitesse de rotation : un curseur pour un `number`, qui règle aussi le rythme du dessin, un menu pour un `select`. |
| `sound_entity` / `sound_volume_entity` | lampe | Un bruit blanc ou un son, en menu (`select`) ou en bouton (`switch`), et le curseur de son volume (`number`). |

```yaml
type: custom:ha-appliance-card
appliance_type: cover
cover_layout: desk
state_entity: cover.standing_desk
presets:
  - { entity: button.office_standing_desk_sit, label: Sit, icon: mdi:chair-rolling }
  - { entity: button.office_standing_desk_stand, label: Stand, icon: mdi:human-handsup }
  - { entity: button.office_standing_desk_maintenance, label: Maintenance, icon: mdi:wrench }
  - { entity: button.office_standing_desk_stop, label: Stop, icon: mdi:stop }
cover_buttons: both
```

</details>

<details>
<summary><b>Pèse-personnes</b></summary>

Un pèse-personne en verre avec son écran. Son `state_entity` est le capteur de poids (Withings, Xiaomi, Eufy, un template...) : l'écran affiche le dernier poids et reste allumé une heure après une pesée, et la ligne d'état dit quand elle a eu lieu (*Pesée 07:42*, ou la date). Avec un objectif, par un capteur (`weight_goal_entity`) ou un nombre (`weight_goal`), la ligne donne ce qu'il reste à perdre ou à prendre, et à moins d'une demi-unité l'écran passe au vert avec une coche : *Objectif atteint*. La graisse, les muscles et les os sont des lignes. Un capteur de poids en kg, lb ou st, ou un nom qui dit balance (scale) ou Withings, choisit le type tout seul.

```yaml
type: custom:ha-appliance-card
appliance_type: scale
state_entity: sensor.withings_poids
weight_goal_entity: sensor.withings_weight_goal
fat_ratio_entity: sensor.withings_taux_de_graisse
muscle_mass_entity: sensor.withings_masse_musculaire
bone_mass_entity: sensor.withings_bone_mass
```

</details>

<details>
<summary><b>Caméras</b></summary>

L'état d'une caméra, pas son image : Home Assistant a ses cartes pour ça. Son `state_entity` est l'entité caméra : *En veille*, *En direct*, *Enregistrement* et *Désactivée* en viennent, *Mouvement détecté* d'un capteur de mouvement, et *Hors ligne* d'un capteur de connectivité éteint. Sa forme est trouvée d'après le nom et la marque : une caméra intérieure orientable, le tube d'une Netatmo Welcome, une caméra extérieure sur batterie façon Arlo sur son support mural, un dôme, une sonnette vidéo, une TrackMix à double objectif, et quatre interphones (platine de rue avec ou sans caméra, combiné et moniteur vidéo intérieurs).

```yaml
type: custom:ha-appliance-card
state_entity: camera.aarlo_camera_avant
motion_entity: binary_sensor.aarlo_motion_camera_avant
connectivity_entity: binary_sensor.aarlo_connected_camera_avant
```

</details>

<details>
<summary><b>Lampes</b></summary>

Son `state_entity` est la lumière : *Allumée* ou *Éteinte*, et allumée, sa luminosité, sa température de couleur et son effet dans les lignes. Le dessin prend la couleur de la lumière et se tamise jusqu'au quart avec sa luminosité ; un effet fait tourner la teinte des segments d'un ruban ou des panneaux. Un interrupteur ou un helper marche aussi, dessiné en blanc chaud, et le bouton de la carte allume et éteint la lampe. Plus de cinquante formes, trouvées d'après le nom ou choisies avec `lamp_layout`. Un projecteur d'étoiles ou de galaxie (`star_projector`, `star_ball`, `star_drum`, `star_astronaut`) plonge le dessin dans une chambre sombre, sa nébuleuse au plafond, de la couleur de la lumière, ou de plusieurs couleurs pendant un effet ; sa luminosité est un curseur et ses effets un menu.

```yaml
type: custom:ha-appliance-card
state_entity: light.lampe_chevet
lamp_layout: bedside
```

</details>

<details>
<summary><b>Boîtes aux lettres et sonnettes</b></summary>

Le `state_entity` d'une boîte aux lettres est son indicateur de courrier (un binary_sensor, un helper) ou son compteur : *Vide*, *Courrier* avec le nombre, *Porte avant ouverte* et *Porte arrière ouverte* d'après les contacts de ses portes. Jusqu'à douze lettres sont dessinées en pile ; une nouvelle entre par la fente quand le compteur monte. Deux dessins : traversante, la rue à gauche ou à droite, et classique sur son poteau. [ha-smart-mailbox](https://github.com/danyial/ha-smart-mailbox) fournit les quatre entités.

```yaml
type: custom:ha-appliance-card
state_entity: input_boolean.bal_courrier
mail_count_entity: counter.bal_compteur
front_door_entity: binary_sensor.bal_porte_avant
back_door_entity: binary_sensor.bal_porte_arriere
```

Une sonnette est une caméra avec son bouton en `ring_entity` :

```yaml
type: custom:ha-appliance-card
state_entity: camera.sonnette
ring_entity: binary_sensor.sonnette_visiteur
motion_entity: binary_sensor.sonnette_mouvement
```

Un interphone sans caméra peut n'avoir que son bouton, en entité d'état : *On sonne* tant qu'il est allumé, l'anneau du bouton d'appel bat.

```yaml
type: custom:ha-appliance-card
appliance_type: camera
camera_layout: intercom
state_entity: binary_sensor.interphone_appel
door_release_entity: button.interphone_ouvre_porte
```

</details>

<details>
<summary><b>Arrosage, litières, détecteurs et enceintes</b></summary>

Un arroseur arrose tant que son interrupteur ou sa vanne est ouvert, et attend la météo quand sa pause pluie est active :

```yaml
type: custom:ha-appliance-card
appliance_type: irrigation
state_entity: switch.pelouse_avant
remaining_time_entity: sensor.pelouse_avant_temps_restant
rain_delay_entity: binary_sensor.pause_pluie
soil_moisture_entity: sensor.humidite_pelouse
```

Un Litter-Robot lit ses propres codes d'état :

```yaml
type: custom:ha-appliance-card
appliance_type: litter_box
state_entity: sensor.litter_robot_status
waste_drawer_entity: sensor.litter_robot_waste_drawer
pet_weight_entity: sensor.litter_robot_pet_weight
```

Un détecteur est un capteur binaire, sa classe d'appareil choisit le dessin :

```yaml
type: custom:ha-appliance-card
appliance_type: detector
state_entity: binary_sensor.fuite_cuisine
battery_entity: sensor.fuite_cuisine_batterie
```

Un détecteur combiné fumée et CO, par exemple un Nest Protect, tient sur une carte : le capteur de fumée en état, celui de CO dans `co_entity` :

```yaml
type: custom:ha-appliance-card
appliance_type: detector
name: Nest Protect
state_entity: binary_sensor.couloir_nest_protect_smoke_status
co_entity: binary_sensor.couloir_nest_protect_co_status
battery_entity: sensor.couloir_nest_protect_battery_level
```

Une console de jeu sur PlayStation Network, ou une Switch avec le temps de jeu de son contrôle parental :

```yaml
type: custom:ha-appliance-card
appliance_type: console
state_entity: media_player.playstation_5
game_entity: sensor.mon_psn_lecture_en_cours
```

```yaml
type: custom:ha-appliance-card
appliance_type: console
console_layout: switch
state_entity: switch.prise_switch
power_entity: sensor.prise_switch_puissance
playtime_entity: sensor.switch_temps_de_jeu
playtime_left_entity: sensor.switch_temps_restant
```


Une borne d'arcade est une `console` dessinée en borne de table ou en borne debout. Avec Recalbox, le jeu en cours s'affiche sur son écran ; en jeu, les joysticks bougent un peu et des boutons s'enfoncent de temps en temps :

```yaml
type: custom:ha-appliance-card
appliance_type: console
console_layout: arcade_bartop
state_entity: switch.recalbox
game_entity: sensor.recalbox_game
system_entity: sensor.recalbox_system
image_entity: image.recalbox_gamepic
arcade_color: blue
arcade_p1_color: green
arcade_p2_color: blue
```

Un flipper virtuel (`console_layout: pincab`, ou un nom comme *pincab*, *pinball*, *flipper*, *PinUP Popper*) est dessiné de trois quarts face, ses pieds au sol. Sur sa prise ou un ping il est au menu, les lampes qui défilent et *PRESS START* sur l'afficheur ; avec la table jouée dans `game_entity`, la bille roule, les flippers frappent et le score défile, et `image_entity` affiche le fronton de la table sur l'écran du haut :

```yaml
type: custom:ha-appliance-card
appliance_type: console
console_layout: pincab
state_entity: binary_sensor.pincab_ping
power_entity: sensor.pincab_plug_power
game_entity: sensor.pinup_current_table
image_entity: image.pinup_backglass
arcade_color: purple
```

Un boîtier de streaming est un lecteur, ici une Apple TV, reconnue d'après son appareil même nommée d'après sa pièce ; ou un décodeur sur une prise connectée :

```yaml
type: custom:ha-appliance-card
appliance_type: streamer
state_entity: media_player.salon
```

```yaml
type: custom:ha-appliance-card
appliance_type: streamer
streamer_layout: decoder
state_entity: switch.prise_decodeur
power_entity: sensor.prise_decodeur_puissance
```

Un capteur de température affiche sa température comme état ; sur les modèles sans écran, le thermomètre se remplit et change de couleur :

```yaml
type: custom:ha-appliance-card
appliance_type: climate_sensor
state_entity: sensor.salon_temperature
humidity_entity: sensor.salon_humidity
battery_entity: sensor.salon_battery
climate_sensor_layout: lcd_stand
```

Un capteur de CO₂ (Aranet4, AirGradient, Netatmo) passe au vert, à l'orange ou au rouge selon les seuils :

```yaml
type: custom:ha-appliance-card
appliance_type: climate_sensor
state_entity: sensor.bureau_co2
temperature_entity: sensor.bureau_temperature
humidity_entity: sensor.bureau_humidity
climate_sensor_layout: co2_eink
co2_warning: 1000
co2_alert: 1500
```

Un volet roulant, un store ou une pergola est un `cover` :

```yaml
type: custom:ha-appliance-card
appliance_type: cover
state_entity: cover.volet_salon
cover_layout: shutter
cover_color: anthracite
```

Une pergola bioclimatique et sa lumière :

```yaml
type: custom:ha-appliance-card
appliance_type: cover
state_entity: cover.pergola
cover_layout: pergola
light_entity: light.pergola
```

Votre photo à la place du dessin, le volet qui descend devant sa fenêtre. Dans l'éditeur, *Importer une photo*, faites-la glisser pour la cadrer, puis placez le cadre en pointillés sur la fenêtre :

```yaml
type: custom:ha-appliance-card
appliance_type: cover
state_entity: cover.salon
illustration_image: /local/volet_salon.jpg
illustration_area: [[10, 6, 38.5, 73], [55.4, 6, 35.3, 73]]
```

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/photo-cover.fr.webp" alt="Vos photos : un volet, une porte de garage, un portail, un lave-linge et une télé">

Votre propre portail qui coulisse, avec deux photos prises du même endroit, dans leur format :

```yaml
type: custom:ha-appliance-card
appliance_type: detector
state_entity: binary_sensor.portail
door_style: sliding_gate
gate_side: right
illustration_image: /local/portail_ferme.jpg
illustration_image_open: /local/portail_ouvert.jpg
illustration_image_ratio: 5/2
illustration_area: [14, 20, 74, 62]
```

Le principe est le même pour un contact de porte, de fenêtre, de porte de garage ou de portail (`appliance_type: detector`, photo prise fermée, sauf la porte de garage et le portail : prenez-les ouverts, ils sont dessinés par-dessus), un lave-linge ou un sèche-linge (le cadre sur le hublot, le tambour dessiné dedans, qui tourne pendant le cycle, et la porte dessinée ouverte quand elle l'est) et un écran (le cadre sur la dalle, son image s'y affiche).


Un pousse-bouton, le petit boîtier collé à côté d'un bouton qu'il appuie, est un `fingerbot`. Les plus répandus, et ce qui les amène dans Home Assistant :

- **Fingerbot et Fingerbot Plus** (Tuya, vendus sous Adaprox, MOES, Zemismart et bien d'autres) : Zigbee avec [Zigbee2MQTT](https://www.zigbee2mqtt.io/devices/TS0001_fingerbot.html) ou [ZHA](https://www.home-assistant.io/integrations/zha/), Bluetooth avec [Tuya BLE](https://github.com/PlusPlus-ua/ha_tuya_ble), ou via une passerelle Tuya avec [Tuya](https://www.home-assistant.io/integrations/tuya/) ou [LocalTuya](https://github.com/xZetsubou/hass-localtuya).
- **SwitchBot Bot** : [SwitchBot Bluetooth](https://www.home-assistant.io/integrations/switchbot/) ou [SwitchBot Cloud](https://www.home-assistant.io/integrations/switchbot_cloud/).
- **N'importe quelle prise connectée** qui le recharge : son interrupteur en `plug_entity`, sa puissance en `power_entity`, pour *En charge* et un bouton *Charge*.

L'éditeur remplit le mode, les courses, la durée d'appui, les interrupteurs et la batterie depuis l'appareil du pousse-bouton. Un Fingerbot Plus sur Zigbee2MQTT, rechargé par une prise :

```yaml
type: custom:ha-appliance-card
appliance_type: fingerbot
name: Télécommande portail
state_entity: switch.fingerbot_portail
bot_mode_entity: select.fingerbot_portail_mode
battery_entity: sensor.fingerbot_portail_battery
lower_entity: number.fingerbot_portail_lower
upper_entity: number.fingerbot_portail_upper
sustain_entity: number.fingerbot_portail_delay
reverse_entity: switch.fingerbot_portail_reverse
touch_entity: switch.fingerbot_portail_touch
plug_entity: switch.prise_fingerbot
power_entity: sensor.prise_fingerbot_power
```

Un SwitchBot Bot, noir :

```yaml
type: custom:ha-appliance-card
appliance_type: fingerbot
state_entity: switch.bot_7c1a
fingerbot_color: black
```

Une enceinte est un lecteur multimédia :

```yaml
type: custom:ha-appliance-card
appliance_type: speaker
speaker_layout: sonos_one
state_entity: media_player.salon
```

Un HomePod blanc, ou une Bose lue dans son nom : `media_player.wave_soundtouch` dessine la Wave SoundTouch sans `speaker_layout`.

```yaml
type: custom:ha-appliance-card
appliance_type: speaker
speaker_layout: smart
speaker_color: white
state_entity: media_player.cuisine
```

Une vanne d'arrivée motorisée est une `valve`. Le moteur se pose sur une vanne quart de tour et tourne sa poignée : ouverte, la poignée suit le tuyau et le fluide passe ; fermée, elle est en travers et le fluide s'arrête à la vanne. Elle pivote pendant qu'elle tourne, et une vanne vue comme un interrupteur joue son quart de tour après chaque changement. L'**Aqara Valve Controller T1** arrive par [Zigbee2MQTT](https://www.zigbee2mqtt.io/devices/VC-X01D.html) ou ZHA comme un `switch` (allumé = ouverte), la capsule **Tuya** comme un `switch` ou une `valve`. Une entité `valve` de Home Assistant est lue telle quelle, `opening` et `closing` compris. Un détecteur de fuite à côté en fait l'alarme :

```yaml
type: custom:ha-appliance-card
appliance_type: valve
state_entity: switch.vanne_arrivee
battery_entity: sensor.vanne_arrivee_battery
leak_entity: binary_sensor.fuite_lave_linge
valve_handle_color: blue
```

Un séchoir à linge mural avec un capteur d'ouverture dessus est un `drying_rack` : ouvert, il est déplié et du linge y sèche ; fermé, il est replié contre le mur. Il se déplie et se replie sur la carte quand son capteur change. Sa batterie est une ligne.

```yaml
type: custom:ha-appliance-card
appliance_type: drying_rack
rack_layout: accordion
rack_color: wood
state_entity: binary_sensor.sechoir_contact
battery_entity: sensor.sechoir_contact_battery
```

Une multiprise avec un interrupteur par prise est un `power_strip` : l'anneau de chaque prise s'allume quand elle est allumée et brille quand elle consomme, et un appui sur une prise la bascule (avec `controls_activation: confirm`, un second appui dans les trois secondes). Debout, par défaut, le nom de chaque prise et sa puissance, *Éteinte* ou *Hors ligne* sont dans une pastille en face d'elle ; couchée (`strip_orientation: horizontal`), une ligne par prise les donne sous le dessin. Le total est une ligne au-dessus. L'éditeur remplit les prises depuis l'appareil de la multiprise, chacune avec le capteur de puissance qui partage un mot avec elle.

Une prise connectée qui ne sert pas à un seul appareil (une lampe un jour, un radiateur le lendemain) est aussi un `power_strip`, dessinée seule avec `strip_layout: plug` : son anneau s'allume en vert, en jaune dès 1000 W et en rouge dès 2000 W, brille quand elle consomme, et un appui dessus la bascule ; ce qu'elle consomme est une ligne sous le dessin. Un interrupteur nommé comme une prise que rien d'autre ne réclame (*Prise bureau*, *Smart plug salon*) est reconnu tout seul.

```yaml
type: custom:ha-appliance-card
appliance_type: power_strip
strip_layout: shelly
state_entity: switch.prises_atelier_imprimante
outlets:
  - entity: switch.prises_atelier_imprimante
    power_entity: sensor.prises_atelier_imprimante_power
    name: Imprimante 3D
  - entity: switch.prises_atelier_prise_frigo
    power_entity: sensor.prises_atelier_frigo_power
    name: Frigo
usb_entity: switch.multiprise_usb
```

Un bar tonneau (HACF #200) est une `lamp` dessinée comme une barrique transformée en bar, lue sur la lumière à l'intérieur : *Ouvert* quand elle est allumée, l'étagère éclairée avec les verres, une carafe et un shaker en haut, les bouteilles en bas, dans la couleur de la lumière ; *Fermé* quand elle est éteinte, un rideau uni devant l'ouverture. Un jukebox est une `speaker` : ses touches pulsent et un cadre rouge parcourt les étiquettes pendant la lecture. Une platine vinyle (HACF #263) est une `speaker` avec `speaker_layout: turntable`, ou lue dans son nom (platine vinyle, tourne-disque, vinyl...) : au démarrage, son capot s'ouvre, le bras pivote et se pose sur le disque, qui tourne ; à l'arrêt, le bras revient sur son support et le capot se referme.

```yaml
type: custom:ha-appliance-card
appliance_type: lamp
lamp_layout: barrel_bar
state_entity: light.bar_tonneau
curtain_color: red
```

```yaml
type: custom:ha-appliance-card
appliance_type: speaker
speaker_layout: jukebox
state_entity: switch.prise_jukebox
power_entity: sensor.prise_jukebox_puissance
power_on_threshold: 80
```

Un distributeur d'eau, refroidisseur et gazéificateur (#140) sur une prise connectée est un `water_dispenser` : *En veille*, *Refroidit* quand le compresseur tourne (givre sur la façade, air chaud qui sort de la grille), *Gazéifie* quand la pompe s'y ajoute (bulles, aiguille du manomètre qui bouge). Distribuer de l'eau plate, fraîche ou gazeuse et remplir le réservoir consomment trop peu pour une prise : ils viennent de leurs propres capteurs ; le verre se remplit, en pétillant pour l'eau gazeuse.

```yaml
type: custom:ha-appliance-card
appliance_type: water_dispenser
water_dispenser_layout: under_sink
state_entity: switch.distributeur_eau
power_entity: sensor.distributeur_eau_puissance
dispensing_entity: binary_sensor.distributeur_eau_debit
dispense_mode_entity: select.distributeur_eau_type
water_total_entity: sensor.distributeur_eau_litres
filter_life_entity: sensor.distributeur_eau_filtre
co2_cylinder_entity: sensor.distributeur_eau_co2
```

Un Thermomix sur une prise connectée est un `food_processor` : *Éteint*, *Prêt* sur quelques watts, *Mélange* quand sa lame tourne, *Cuisson* à partir de 600 W, la vapeur montant du bol. Son écran affiche la puissance mesurée par la prise, la seule chose qu'une prise connaît.

```yaml
type: custom:ha-appliance-card
appliance_type: food_processor
food_layout: tm6
state_entity: switch.prise_thermomix
power_entity: sensor.prise_thermomix_puissance
```

Un cuit-vapeur sur une prise connectée est un `steamer` : *Éteint*, *Prêt* sur quelques watts, *Cuisson vapeur* au-dessus de 50 W, l'eau qui bout dans son réservoir et la vapeur qui sort du couvercle.

```yaml
type: custom:ha-appliance-card
appliance_type: steamer
state_entity: switch.prise_cuit_vapeur
power_entity: sensor.prise_cuit_vapeur_puissance
```

Un WC lavant (TOTO Neorest ou un abattant Washlet, Geberit AquaClean, un WC japonais Tuya) est un `smart_toilet` : *Éteint*, *Prêt*, *Abattant ouvert* quand son abattant le dit ou quand quelqu'un est devant (`presence_entity`), *Lavage* quand son état dit lavage (ou quand son chauffe-eau consomme, sur une prise, 300 W), *Séchage* quand il dit séchage. L'abattant se lève, la buse sort et asperge, l'air chaud monte, le siège rougeoie quand il chauffe (`seat_heat_entity`) et la veilleuse (`light_entity`) éclaire dessous. `lid_entity` lit son abattant (HACF #264).

```yaml
type: custom:ha-appliance-card
appliance_type: smart_toilet
state_entity: select.washlet_mode
seat_heat_entity: switch.washlet_seat_heating
presence_entity: binary_sensor.bathroom_presence
light_entity: light.washlet_night_light
```

Un capteur de vent (Ecowitt, Netatmo, Davis, une station maison...) est un `wind_sensor`, ou se reconnaît à son nom (*wind speed*, *anémomètre*, *vitesse du vent*...) ou à sa classe `wind_speed`. `state_entity` est sa vitesse, dans l'unité de l'entité ; l'état nomme la force sur l'échelle de Beaufort avec son numéro (*Petite brise · Bft 3*, *Coup de vent · Bft 8*...), depuis des km/h, m/s, mph, nœuds ou ft/s. Une entité `weather` en `state_entity` donne d'elle-même la vitesse, les rafales et la direction. `wind_layout` choisit le dessin : `rose` (par défaut), une rose des vents dont la flèche se tient là d'où vient le vent et pointe dans le sens où il souffle, ou `cups`, un anémomètre dont les coupelles tournent plus vite quand le vent forcit, vu du sud, sa girouette face au vent. `wind_direction_entity` prend des degrés ou des lettres (`SSO`), `wind_direction_average_entity` ajoute un repère creux sur la rose. `gust_entity`, `max_gust_entity` et `battery_entity` ajoutent leurs lignes, et `info_entities` tout le reste (tension de la pile, signal). `wind_scale: false` masque l'échelle de Beaufort sous le dessin et ce numéro ; `wind_arrow_color` et `wind_average_color` (`#rrggbb`) colorent les deux repères. `show_history: true` déplie le vent et ses rafales sur 24 heures, 7 et 30 jours.

```yaml
type: custom:ha-appliance-card
appliance_type: wind_sensor
state_entity: sensor.ws90_wind_speed
gust_entity: sensor.ws90_wind_gust
max_gust_entity: sensor.ws90_max_daily_gust
wind_direction_entity: sensor.ws90_wind_direction
wind_direction_average_entity: sensor.ws90_wind_direction_10min_avg
battery_entity: sensor.ws90_battery
show_history: true
```

Un tensiomètre (Viatom / Checkme BP2, Withings, Omron, Medisana, A&D...) est un `blood_pressure`, ou reconnu par son nom (*tensiomètre*, *blood pressure*, *systolic*, *Blutdruck*...). Son dessin affiche la dernière mesure en grands chiffres, SYS, DIA et le pouls, et la garde quand le tensiomètre s'éteint et que ses capteurs passent hors ligne : la carte relit alors la dernière dans l'historique de Home Assistant, sur 30 jours. `bp_layout` choisit le dessin : `cuff` (brassard tout-en-un, Checkme BP2), `tube` (un tube à côté du brassard, Withings BPM Connect) ou `monitor` (posé sur la table avec son tuyau et son brassard, Omron), et `illustration_color` la couleur du boîtier. La tension vient de `systolic_entity` et `diastolic_entity`, ou d'un seul capteur du type *118/78* ; le pouls de `pulse_entity`. Tant que `status_entity` dit qu'il mesure, le brassard se gonfle et le cœur bat. Tout le reste est facultatif : `last_measurement_entity`, `irregular_entity` (rythme irrégulier), `mean_pressure_entity` (pression moyenne), `pulse_pressure_entity`, `user_entity`, `battery_entity`, `connection_entity` et `signal_entity`. `show_history: true` trace les deux tensions ensemble, sur 7, 30 ou 90 jours (#163). Avec un seul tensiomètre pour plusieurs personnes, `bp_users` liste les capteurs de chacune : la carte affiche un bouton par personne, et ses chiffres, son dessin et son historique suivent celle choisie, que chaque navigateur retient (#183). Batterie, Bluetooth, signal et état restent communs, et rien ne change sur l'appareil. La carte ne montre que ce que lit l'appareil : elle ne donne aucun avis médical.

```yaml
type: custom:ha-appliance-card
appliance_type: blood_pressure
bp_layout: cuff
systolic_entity: sensor.bp2_systolic
diastolic_entity: sensor.bp2_diastolic
pulse_entity: sensor.bp2_heart_rate
status_entity: sensor.bp2_device_state
last_measurement_entity: sensor.bp2_time
irregular_entity: sensor.bp2_irregular_heartbeat
battery_entity: sensor.bp2_battery
show_history: true
```

Plusieurs personnes sur le même tensiomètre :

```yaml
type: custom:ha-appliance-card
appliance_type: blood_pressure
bp_layout: cuff
battery_entity: sensor.bp2_battery
show_history: true
bp_users:
  - name: Alex
    systolic_entity: sensor.bp2_alex_systolic
    diastolic_entity: sensor.bp2_alex_diastolic
    pulse_entity: sensor.bp2_alex_pulse
  - name: Robin
    systolic_entity: sensor.bp2_robin_systolic
    diastolic_entity: sensor.bp2_robin_diastolic
    pulse_entity: sensor.bp2_robin_pulse
```

Chaque personne peut avoir `name`, `systolic_entity`, `diastolic_entity`, `pulse_entity`, `irregular_entity`, `mean_pressure_entity`, `pulse_pressure_entity` et `last_measurement_entity`.

Un masseur de pieds shiatsu (MOUNTRAX, Naipo, Renpho et les autres) est un `foot_massager`, ou reconnu par son nom (*masseur de pieds*, *foot massager*, *Fussmassage*, *masajeador de pies*...) : *Massage en cours* ou *Éteint*, les rouleaux de ses deux logements qui pétrissent plus vite avec `intensity_entity`, les coussins d'air sur leurs côtés qui gonflent avec `air_entity`, les logements qui rougeoient et l'air chaud qui monte avec `heat_entity`, et son bandeau de commande qui allume la durée et le L-M-H de chaque réglage. Chacun est facultatif et peut être un interrupteur, un select (Low, Medium, High), un nombre ou un capteur ; un script ou un bouton (une commande infrarouge envoyée par Harmony, Broadlink...) devient une touche sur la carte. Le temps restant vient de `remaining_time_entity` (un minuteur ou un capteur) ; sans lui, sur un masseur qui ne peut pas le dire, il est décompté depuis l'allumage de son état, sur la durée de `duration_entity` (un select 15 min ou 30 min) ou de `massage_duration` (minutes), puis la carte affiche *Massage terminé* (#158).

Pour un masseur commandé par une télécommande infrarouge, gardez son état dans un `input_boolean` que le script de mise en marche bascule aussi :

```yaml
type: custom:ha-appliance-card
appliance_type: foot_massager
state_entity: input_boolean.foot_massager
toggle_entity: script.foot_massager_power
intensity_entity: input_select.foot_massager_level
air_entity: input_select.foot_massager_air
heat_entity: input_boolean.foot_massager_heat
massage_duration: 15
```

Une couverture chauffante est une `heated_blanket` : *Chauffe* quand elle consomme, *Maintien au chaud* allumée sous le seuil (5 W), son niveau en ligne et sur l'écran de sa télécommande, les fils plus vifs avec le niveau et l'air chaud qui monte quand elle chauffe. Une double a ses deux côtés séparés, chacun avec sa télécommande, sa ligne et son bouton (#157).

```yaml
type: custom:ha-appliance-card
appliance_type: heated_blanket
state_entity: switch.couverture_gauche
heat_level_entity: number.couverture_gauche_niveau
zone_2_entity: switch.couverture_droite
heat_level_2_entity: number.couverture_droite_niveau
remaining_time_entity: timer.couverture_arret_auto
power_entity: sensor.couverture_puissance
```

Une bouteille de propane sur un capteur de niveau (EPTTECH LPG-2412-BT, Mopeka) est une `gas_cylinder` : son niveau en %, le gaz restant en kg, *Bas* sous 20 %, *Presque vide* sous 10 %, le liquide vu par une découpe dans l'acier et le capteur qui clignote sous la bouteille (#154).

```yaml
type: custom:ha-appliance-card
appliance_type: gas_cylinder
gas_layout: 11kg
state_entity: sensor.niveau_propane
remaining_entity: sensor.propane_restant
liquid_height_entity: sensor.hauteur_propane
battery_entity: sensor.capteur_propane_batterie
signal_entity: sensor.capteur_propane_rssi
```

Un thermomètre de cuisson est un `bbq_thermometer` : chaque sonde et sa cible en ligne, *Cuisson* dès qu'une sonde chauffe, *Cible atteinte* en rouge quand l'une y arrive. Le voyant, et l'anneau de chaque sonde, passent du bleu quand c'est froid au vert, jaune, orange puis rouge à la cible (#156).

```yaml
type: custom:ha-appliance-card
appliance_type: bbq_thermometer
bbq_layout: igrill
probe_entity: sensor.igrill_sonde_1
probe_target: 63
probe_2_entity: sensor.igrill_sonde_2
probe_2_target: 74
battery_entity: sensor.igrill_batterie
signal_entity: sensor.igrill_rssi
```

Un Typhur Sync, avec ses cinq zones, par exemple avec l'[intégration Typhur Sync](https://github.com/miguelcaravantes/ha-typhur-sync-gold-ble). Choisissez la température à cœur de la sonde dans l'éditeur, il remplit tout seul le reste de cette sonde :

```yaml
type: custom:ha-appliance-card
appliance_type: bbq_thermometer
bbq_layout: typhur
state_entity: sensor.typhur_sync_gold_probe_1_core_temperature
probe_target_entity: sensor.typhur_sync_gold_probe_1_target_temperature
ambient_entity: sensor.typhur_sync_gold_probe_1_ambient_temperature
probe_area_1_entity: sensor.typhur_sync_gold_probe_1_area_temperature_1
probe_area_2_entity: sensor.typhur_sync_gold_probe_1_area_temperature_2
probe_area_3_entity: sensor.typhur_sync_gold_probe_1_area_temperature_3
probe_area_4_entity: sensor.typhur_sync_gold_probe_1_area_temperature_4
probe_area_5_entity: sensor.typhur_sync_gold_probe_1_area_temperature_5
cook_state_entity: sensor.typhur_sync_gold_probe_1_cooking_state
elapsed_time_entity: sensor.typhur_sync_gold_probe_1_current_cook_time
battery_entity: sensor.typhur_sync_gold_probe_1_probe_battery
base_battery_entity: sensor.typhur_sync_gold_base_station_base_battery
```

Une Ninja CREAMi ou SLUSHi sur une prise connectée est un `frozen_treat` : *Éteint*, *Prêt* sur quelques watts, *Turbinage* pendant que la palette descend dans le pot et tourne (*Préparation* pour une SLUSHi, sa vis qui tourne dans le granité), puis *Terminé* pendant dix minutes (*Prêt à servir* pendant une demi-heure sur une SLUSHi). Ces machines n'ont pas de Wi-Fi : la puissance de la prise est tout ce que la carte lit.

```yaml
type: custom:ha-appliance-card
appliance_type: frozen_treat
frozen_layout: creami_deluxe
frozen_flavor: strawberry
state_entity: switch.prise_creami
power_entity: sensor.prise_creami_puissance
```

Une Reolink TrackMix avec ses détections IA, son projecteur, sa sirène et son suivi :

```yaml
type: custom:ha-appliance-card
state_entity: camera.trackmix_fluent
camera_layout: trackmix
person_entity: binary_sensor.trackmix_personne
vehicle_detection_entity: binary_sensor.trackmix_vehicule
animal_entity: binary_sensor.trackmix_animal
spotlight_entity: light.trackmix_projecteur
siren_entity: siren.trackmix_sirene
tracking_entity: switch.trackmix_suivi_auto
```

</details>

### L'hiver arrive

<details>
<summary><b>Options</b></summary>

Quand le jardin s'endort, la carte le couche aussi. Cochez `winter`, ou donnez une entité marche/arrêt avec `winter_entity` (un `input_boolean` allumé en octobre, une automatisation sur la température de l'eau), et l'appareil est dessiné rangé pour l'hiver, sous la neige qui tombe. Il affiche *Hivernage*.

<img src="https://raw.githubusercontent.com/ADNPolymerase/ha-appliance-card/main/docs/family-winter.fr.webp" alt="L'hiver arrive : appareils rangés pour l'hiver">

| Appareil | Option | Dessin |
|---|---|---|
| Pompe de piscine | `winter` / `winter_entity` | De la neige sur la pompe et le filtre. Une pompe qui tourne pour le hors-gel continue de le dire. |
| Spa | `winter` / `winter_entity` | Sous sa couverture isolante. |
| Arrosage | `winter` / `winter_entity` | Le robinet purgé, le programmateur rentré, de la neige sur la pelouse et les massifs. |
| Barbecue à pellets | `winter` / `winter_entity` | Sous sa housse. |
| Robot tondeuse, robot de piscine | `robot_winter` / `robot_winter_entity` | La tondeuse sous la neige sur sa pelouse et sa base ; le robot de piscine posé sur la margelle sous la neige, le bassin sous sa bâche. Quoi que dise l'intégration, débranché compris, sans ligne. |
| Ventilateur de plafond | sa `direction` | Il tourne dans le sens hiver, l'air chaud renvoyé vers le bas en orange (`fan_direction_inverted` si votre ventilateur appelle l'hiver *forward*). |

Un seul helper pour tout le jardin :

```yaml
winter_entity: input_boolean.winter        # piscine, spa, arrosage, barbecue
robot_winter_entity: input_boolean.winter  # tondeuse, robot de piscine
```

Sur une tablette murale un peu lente, `winter_snowfall: false` garde la neige posée partout mais arrête la chute des flocons.

</details>

### Options communes à plusieurs familles

<details>
<summary><b>Options</b></summary>

| Option | Types | Description |
|---|---|---|
| `heating_entity` | four, robot cuiseur, cuiseur à riz, chauffe-eau | Dit s'il chauffe quand l'entité d'état ne le dit pas. À défaut, déduit de l'état en cours. |
| `light_entity` | four, hotte, imprimante 3D | Éclairage, en petite bascule dans l'en-tête. Allumé, il éclaire aussi l'enceinte de l'imprimante. |
| `temperature_decimals` | tous les types qui affichent une température | `0` (défaut, au degré), `1` (au dixième) ou `auto` (la précision d'affichage de l'entité, ou la valeur telle quelle pour la température ambiante d'une entité climate), sur l'écran de l'appareil et dans la liste. Dans l'éditeur, sous le champ de température ou avec l'apparence. |
| `temperature_entity` | bouilloire, chauffe-eau, chaudière, pompe à chaleur | Température de l'eau (de départ sur une chaudière ou une pompe à chaleur), affichée sur l'appareil et dans la liste. Une entité `water_heater` donne la sienne toute seule. Sur un chauffe-eau, l'eau chaude remplit la cuve de 15 à 65 °C. |
| `temperature_entity` | plancher chauffant, spa, sauna, aquarium | La température sur l'écran et en ligne, lue sur un capteur ou une entité `climate`. Sans elle, le `current_temperature` du thermostat. |

</details>

## Guides

Ce qui marche pareil sur tous les appareils. Chaque guide s'ouvre d'un clic.

<details>
<summary><b>Une prise connectée seule</b></summary>

Rien ne relie la plupart des appareils à Home Assistant, mais une prise connectée avec mesure les lit quand même. Son interrupteur et sa mesure suffisent :

```yaml
type: custom:ha-appliance-card
appliance_type: washer
state_entity: switch.prise_lave_linge
power_entity: sensor.prise_lave_linge_puissance
```

Dans l'éditeur visuel, *Source : Une prise connectée* garde les menus courts : l'interrupteur de la prise, sa mesure et les capteurs à côté, rien du programme, du temps restant ni des boutons d'une intégration. L'interrupteur de la prise sert de bouton marche/arrêt.

Chaque type connaît la puissance à laquelle il travaille, il n'y a donc pas de seuil à régler. En dessous, une prise allumée affiche *En veille*, et un cycle qui a tourné *Terminé*. `power_on_threshold` en fixe un autre.

| Type | Travaille au-dessus de | Ce que dit la mesure en plus |
|---|---|---|
| lave-linge | 10 W | *Chauffe* à partir de 1000 W, *Essorage* à partir de 200 W, *Lavage* en dessous (`heat_threshold`, `spin_threshold`) |
| lave-vaisselle | 10 W | *Chauffe* à partir de 1000 W, *Lavage* en dessous, puis *Séchage* pendant 20 minutes quand il ne consomme plus (`power_off_delay`) |
| sèche-linge | 10 W | *Séchage* à partir de 600 W, *Refroidissement* en dessous |
| machine à café, cuiseur à riz | 200 W, 100 W | *Maintien au chaud* sur quelques watts |
| plaque de cuisson | 50 W | autant de foyers allumés qu'elle consomme, chacun avec son niveau, puis *Chaleur résiduelle* pendant dix minutes (`zone_power`) |
| fer à repasser | 10 W | *En chauffe*, puis *Prêt* quand le thermostat coupe ; plus il consomme, plus il y a de vapeur |
| chauffe-eau instantané | 200 W | *En chauffe* |
| four, micro-ondes, bouilloire, friteuse, grille-pain, chauffe-eau | 50 W | *En cours*, *En chauffe*, *Cuisson* ou *Grillage* |
| robot cuiseur, imprimante 3D | 20 W, 30 W | *En cours* |
| robot de cuisine | 5 W | *Prêt* sur quelques watts, *Mélange*, puis *Cuisson* à partir de 600 W (`heat_threshold`) |
| petit chauffage, déshumidificateur, pompe, plancher chauffant | 30 W | *Chauffage*, *Déshumidification* ou *Pompage* |
| sèche-serviettes, pompe de piscine, spa, sauna | 10 W, 50 W, 50 W, 100 W | *Confort*, *Filtration* ou *Chauffage* |
| humidificateur | 5 W | *Humidification* |
| hotte, ventilateur, purificateur | 5 W, 3 W, 3 W | à l'arrêt au repos ; avec `speed_power_max`, la vitesse selon la consommation |
| aquarium, sapin de Noël, fontaine | 3 W, 2 W, 1 W | allumé, ou l'eau qui coule |

Le frigo, le sèche-cheveux, les écrans, les bornes, les robots sur leur station, les panneaux solaires et les batteries lisent leur mesure à leur façon, décrite dans leur section.

L'état d'une intégration (Electrolux, Home Connect, SmartThings…) en dit toujours plus qu'une mesure, et garde la main : la mesure n'ajoute alors que sa ligne de puissance.

**[L'essayer dans la démo](https://adnpolymerase.github.io/ha-appliance-card/docs/demo.html?view=live&plug=1&lang=fr)** : chaque carte n'y a qu'une prise, et chaque curseur de puissance couvre ce que consomme vraiment son appareil.

</details>

<details>
<summary><b>Exemples</b></summary>

```yaml
type: custom:ha-appliance-card
state_entity: sensor.lave_linge_appliance_state
program_entity: select.lave_linge_program_uid
remaining_time_entity: sensor.lave_linge_time_to_end
door_entity: binary_sensor.lave_linge_door_state
info_entities:
  - entity: select.lave_linge_temperature
    icon: mdi:thermometer
pause_entity: button.lave_linge_execute_command_pause
stop_entity: button.lave_linge_execute_command_stopreset
```

```yaml
type: custom:ha-appliance-card
appliance_type: oven
state_entity: sensor.four_state
target_temperature_entity: number.four_consigne
current_temperature_entity: sensor.four_temperature
light_entity: light.four_eclairage
```

```yaml
type: custom:ha-appliance-card
appliance_type: cooktop
state_entity: sensor.plaque_state
zones:
  - level_entity: sensor.plaque_foyer_1_niveau
    residual_heat_entity: binary_sensor.plaque_foyer_1_chaud
    name: Avant gauche
  - level_entity: sensor.plaque_foyer_2_niveau
```

```yaml
type: custom:ha-appliance-card
appliance_type: boiler
state_entity: sensor.chaudiere_code_afficheur
temperature_entity: sensor.chaudiere_temperature_depart
```

```yaml
type: custom:ha-appliance-card
appliance_type: heat_pump
state_entity: climate.heat_pump_zone
hot_water_entity: binary_sensor.heat_pump_hot_water
temperature_entity: sensor.heat_pump_flow_temperature
outdoor_temperature_entity: sensor.heat_pump_outdoor_temperature
power_entity: sensor.heat_pump_power
heat_output_entity: sensor.heat_pump_heat_output
```

Une Panasonic Aquarea sous HeishaMon, avec ses vannes et chaque circuit mesuré à part :

```yaml
type: custom:ha-appliance-card
appliance_type: heat_pump
state_entity: climate.aquarea_zone_1
hot_water_entity: sensor.aquarea_3_way_valve
heating_entity: sensor.aquarea_2_way_valve
cooling_entity: sensor.aquarea_2_way_valve
compressor_entity: sensor.aquarea_compressor_frequency
water_flow_entity: sensor.aquarea_pump_flow
power_entity: sensor.aquarea_heat_power_consumed
heat_output_entity: sensor.aquarea_heat_power_produced
cooling_power_entity: sensor.aquarea_thermal_cooling_power_consumption
cooling_output_entity: sensor.aquarea_thermal_cooling_power_production
hot_water_power_entity: sensor.aquarea_dhw_power_consumed
hot_water_output_entity: sensor.aquarea_dhw_power_produced
underfloor_heating: true
```

```yaml
type: custom:ha-appliance-card
appliance_type: printer_3d
state_entity: sensor.p1s_print_status
phase_entity: sensor.p1s_current_stage
progress_entity: sensor.p1s_print_progress
remaining_time_entity: sensor.p1s_remaining_time
program_entity: sensor.p1s_task_name
nozzle_temperature_entity: sensor.p1s_nozzle_temperature
nozzle_target_entity: sensor.p1s_nozzle_target_temperature
bed_temperature_entity: sensor.p1s_bed_temperature
bed_target_entity: sensor.p1s_bed_target_temperature
current_layer_entity: sensor.p1s_current_layer
total_layers_entity: sensor.p1s_total_layer_count
light_entity: light.p1s_chamber_light
```

Avec une simple prise connectée :

```yaml
type: custom:ha-appliance-card
appliance_type: water_heater
state_entity: sensor.prise_cumulus_puissance
power_entity: sensor.prise_cumulus_puissance
power_on_threshold: 10
```

</details>

<details>
<summary><b>Renommer des valeurs brutes (<code>value_map</code>)</b></summary>

Quand une intégration expose une phase en code ou en terme non traduit, `value_map` la renomme, ligne d'info par ligne d'info :

```yaml
info_entities:
  - entity: sensor.washing_machine_program_phase
    label: Phase
    value_map:
      0: Prêt
      1: Lavage
      18: Terminé
```

La casse est ignorée et une valeur absente de la table s'affiche telle quelle. Dans l'éditeur visuel, c'est une ligne `code: libellé` par correspondance.

</details>

<details>
<summary><b>Entités d'alerte</b></summary>

Home Connect donne à chaque alerte une entité à part : sel ou liquide de rinçage presque vide, réservoir i-Dos bas, filtre à nettoyer. Listées dans `alerts_entities`, chacune s'affiche tant qu'elle est *present* ou *confirmed* (acquittée sur l'appareil, le sel toujours bas), et disparaît quand l'appareil passe à *off*. Une seule alerte s'affiche en rouge sous son propre nom ; plusieurs se rangent derrière leur nombre, *2 alertes*, qui ouvre leur liste. Un appui sur une alerte ouvre son entité.

```yaml
appliance_type: dishwasher
state_entity: sensor.lave_vaisselle_etat_de_fonctionnement
alerts_entities:
  - sensor.lave_vaisselle_sel_presque_vide
  - sensor.lave_vaisselle_liquide_de_rincage_presque_vide
  - entity: sensor.lave_vaisselle_rappel_d_entretien_de_la_machine
    label: Lancer un entretien
    icon: mdi:spray-bottle
```

Home Assistant crée ces entités désactivées : activez d'abord celles qui vous intéressent sur la page de l'appareil. L'éditeur visuel les trouve ensuite tout seul, quelle que soit la langue de leur nom, et laisse de côté les événements qui ne font que rendre compte d'un programme (terminé, interrompu). Son menu *Ajouter une alerte…* ne propose que les alertes de l'appareil : ses événements, et les capteurs binaires qui signalent un problème, une fuite ou une batterie faible. *Autre entité…*, en bas du menu, accepte n'importe quelle entité de n'importe quel appareil, le `binary_sensor` du déshydratant d'un distributeur par exemple, en alerte tant qu'il est à on.

</details>
<details>
<summary><b>Entretien et consommables</b></summary>

Ce qui s'use ou se nettoie sur un robot, un purificateur ou n'importe quel appareil : listez les capteurs dans `maintenance_entities`, et un bouton *Entretien* sous le dessin montre la pièce la plus usée, en rouge sous 10 %, avec le nombre de pièces à voir. Il ouvre la liste : un anneau par pièce, ce qu'il en reste en % et en heures, et un bouton qui remet son compteur à zéro, toujours en deux appuis au moins. Sur une carte compacte avec `compact_lines: toggle`, le bouton se replie avec les lignes, et une clé rouge à côté du nom signale une pièce à voir.

```yaml
appliance_type: robot
state_entity: vacuum.mova_z70
maintenance_entities:
  - sensor.mova_z70_main_brush_left
  - sensor.mova_z70_side_brush_left
  - sensor.mova_z70_filter_left
  - entity: sensor.mova_z70_sensor_dirty_left
    label: Capteurs
```

Une entité par pièce suffit : ses heures restantes et son bouton de remise à zéro sont trouvés sur le même appareil. Le menu de l'éditeur propose les pièces de l'appareil, et *Tout ajouter* les prend d'un coup (Dreame, Mova, Roborock, Ecovacs, Xiaomi…). Les intégrations créent souvent les boutons de remise à zéro désactivés : activez-les sur la page de l'appareil. Un Roborock ou un Xiaomi ne donne que les heures : la part est calculée d'après la durée de vie que compte leur fabricant. Ces heures sont des heures d'utilisation, elles ne sont donc jamais converties en jours.

Une entrée accepte aussi `icon`, `time_entity`, `reset_entity`, `low` (le seuil rouge de cette pièce) et `life` (les heures qu'elle dure, pour un capteur qui ne donne que les heures restantes).

</details>

<details>
<summary><b>Trop d'états (<code>"*"</code>)</b></summary>

Une lavante-séchante déroule un seul long programme en une dizaine d'étapes nommées, qui veulent presque toutes dire *en cours*. Plutôt que de les nommer une par une, on nomme les quelques-unes qui n'en sont pas et on envoie le reste dans une seule catégorie :

```yaml
state_map:
  Ready To Start: idle
  End Of Cycle: done
  "*": running
```

Le fourre-tout passe en dernier : les états que la carte connaît déjà gardent leur sens, et seul ce qui dépasse y atterrit. Les guillemets sont ceux du YAML : un `*` nu ouvre un alias.

</details>

## Remerciements

- [@chike-he](https://github.com/chike-he) : traduction chinoise ([#3](https://github.com/ADNPolymerase/ha-appliance-card/issues/3))
- [@pbarone](https://github.com/pbarone) : prise en charge de `device_class: timestamp` pour le temps restant ([#2](https://github.com/ADNPolymerase/ha-appliance-card/pull/2))
- [@monsivar](https://github.com/monsivar) : alias de locale du bokmål norvégien ([#10](https://github.com/ADNPolymerase/ha-appliance-card/pull/10)) et illustration dédiée du lave-vaisselle ([#11](https://github.com/ADNPolymerase/ha-appliance-card/pull/11))

## Licence

MIT. Voir [LICENSE](LICENSE). Les logos des applis de streaming viennent de [Simple Icons](https://simpleicons.org) (CC0) ; les marques restent à leurs propriétaires.
