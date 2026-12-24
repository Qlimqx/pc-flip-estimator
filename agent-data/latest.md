# Rapport de l'agent quotidien — 2026-12-24

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/51523936809))
- Début : 2026-12-24 07:09 (Paris) · Fin : 2026-12-24 07:11 (Paris) · Durée : 97 s
- Échéance de travail : 2026-12-24 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 218 |
| Prix vérifiés (données reçues) | 117 |
| Prix mis à jour | 45 (dont 26 à relire) |
| En attente de confirmation (saut > 15 %) | 2 |
| Données insuffisantes (valeur conservée) | 101 |
| Rejetés (écart aberrant, valeur conservée) | 72 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 96 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 436 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 72 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.5356 €/Go, 24 annonces) — écart de 95 % à la référence (1.3 € -> 2.5356 €), au-delà de 60 %
- **ram:ddr4** : en-attente-confirmation (mesuré 5.9541 €/Go, 18 annonces) — saut de 25 % (4.77 € -> 5.9541 €) : appliqué seulement s'il est confirmé au prochain run
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0367 €/Go, 24 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1572 €/Go, 56 annonces) — appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **stockage:nvme** : rejete (mesuré 0.2025 €/Go, 45 annonces) — écart de 76 % à la référence (0.115 € -> 0.2025 €), au-delà de 60 %

## À vérifier manuellement

- **RTX 5070 Ti** [prix-rejete] : écart de 300 % à la référence (1150 € -> 4604.59 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 282 % à la référence (720 € -> 2747.4 €), au-delà de 60 %
- **RTX 5060** [prix-rejete] : écart de 263 % à la référence (335 € -> 1216.45 €), au-delà de 60 %
- **RTX 2080 Super** [prix-rejete] : écart de 105 % à la référence (260 € -> 531.74 €), au-delà de 60 %
- **RTX 2070** [prix-rejete] : écart de 156 % à la référence (175 € -> 447.22 €), au-delà de 60 %
- **RX 6650 XT** [prix-rejete] : écart de 115 % à la référence (280 € -> 601.96 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 141 % à la référence (185 € -> 445.99 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 173 % à la référence (355 € -> 969.96 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 207 % à la référence (250 € -> 766.95 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 238 % à la référence (130 € -> 439.22 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 136 % à la référence (340 € -> 802.31 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 189 % à la référence (660 € -> 1907.21 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 256 % à la référence (1250 € -> 4452.73 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 177 % à la référence (205 € -> 567.01 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 216 % à la référence (260 € -> 821.33 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 153 % à la référence (180 € -> 454.62 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 139 % à la référence (180 € -> 430.12 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 69 % à la référence (270 € -> 455.5 €), au-delà de 60 %
- **RTX 3070** [prix-rejete] : écart de 67 % à la référence (295 € -> 491.46 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 125 % à la référence (78 € -> 175.42 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 151 % à la référence (320 € -> 804.13 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 95 % à la référence (510 € -> 994.24 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 176 % à la référence (660 € -> 1824.25 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [ecart-notable] : appliqué mais écart de 60 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 60 % à la référence (280 € -> 448.81 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 119 % à la référence (175 € -> 383.93 €), au-delà de 60 %
- **RX 7600** [prix-rejete] : écart de 120 % à la référence (275 € -> 604.25 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 154 % à la référence (172 € -> 436.42 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 68 % à la référence (155 € -> 260.69 €), au-delà de 60 %
- **RTX 2060 Super** [prix-rejete] : écart de 84 % à la référence (175 € -> 322.02 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 342 % à la référence (1150 € -> 5085.36 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 75 % à la référence (200 € -> 350 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 58 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 227 % à la référence (108 € -> 353.5 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 88 % à la référence (48 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 75 % à la référence (45 € -> 78.7 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 90 % à la référence (88 € -> 167.1 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 111 % à la référence (165 € -> 347.62 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 125 % à la référence (300 € -> 674.02 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 142 % à la référence (33 € -> 79.99 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [prix-rejete] : écart de 98 % à la référence (250 € -> 496 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 218 % à la référence (68 € -> 216.34 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 247 % à la référence (88 € -> 304.96 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 256 % à la référence (98 € -> 348.57 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 148 % à la référence (180 € -> 446.09 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 171 % à la référence (122 € -> 330.89 €), au-delà de 60 %
- **Intel Core i7-8700K** [prix-rejete] : écart de 92 % à la référence (115 € -> 220.64 €), au-delà de 60 %
- **Intel Core i7-6700K** [prix-rejete] : écart de 69 % à la référence (58 € -> 97.8 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RX 580** [prix-rejete] : écart de 84 % à la référence (85 € -> 156.7 €), au-delà de 60 %
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [prix-rejete] : écart de 77 % à la référence (75 € -> 132.65 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 293 % à la référence (90 € -> 353.5 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 97 % à la référence (65 € -> 127.75 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 433 % à la référence (42 € -> 223.85 €), au-delà de 60 %
- **GTX 980 Ti** [prix-rejete] : écart de 135 % à la référence (105 € -> 246.64 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 224 % à la référence (42 € -> 136.07 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 544 % à la référence (27 € -> 173.9 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 135 % à la référence (47 € -> 110.31 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 506 % à la référence (28 € -> 169.82 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i7-2600K** [prix-rejete] : écart de 294 % à la référence (22 € -> 86.72 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 145 % à la référence (30 € -> 73.5 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 512 % à la référence (25 € -> 152.94 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 119 % à la référence (25 € -> 54.79 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 289 % à la référence (36 € -> 140.11 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 75 % à la référence (28 € -> 49.06 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 100 % à la référence (20 € -> 40.06 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **GTX 570** [prix-rejete] : écart de 730 % à la référence (18 € -> 149.47 €), au-delà de 60 %
- **ram:ddr3** [prix-rejete] : écart de 95 % à la référence (1.3 € -> 2.5356 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 76 % à la référence (0.115 € -> 0.2025 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 9 annonce(s), 3 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **Intel Core i3-4170** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-3240** [composant-manquant] : 5 annonce(s), 2 vendeur(s) — seulement 5 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-4440** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-7700** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i7-5820K** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-10900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
