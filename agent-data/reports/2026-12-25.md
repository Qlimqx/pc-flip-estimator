# Rapport de l'agent quotidien — 2026-12-25

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/51737174037))
- Début : 2026-12-25 07:09 (Paris) · Fin : 2026-12-25 07:11 (Paris) · Durée : 103 s
- Échéance de travail : 2026-12-25 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 219 |
| Prix vérifiés (données reçues) | 121 |
| Prix mis à jour | 50 (dont 31 à relire) |
| En attente de confirmation (saut > 15 %) | 1 |
| Données insuffisantes (valeur conservée) | 97 |
| Rejetés (écart aberrant, valeur conservée) | 71 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 1 |
| Composants manquants détectés mais non ajoutés | 11 |
| Prix absents ou obsolètes (> 45 jours) | 96 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 436 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 71 prix rejeté(s) comme aberrants (valeur conservée)

## Composants ajoutés

- **Intel Core i3-3240** (cpu) : 12.4 € (10.54 €–14.26 €), confiance moyenne, 6 annonces / 3 vendeurs, attributs estimés : tier, faciliteRevente, decoteAnciennete, socket

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.4694 €/Go, 22 annonces) — écart de 90 % à la référence (1.3 € -> 2.4694 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 5.9541 €/Go, 17 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0344 €/Go, 26 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1764 €/Go, 61 annonces) — appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour-a-verifier (mesuré 0.178 €/Go, 45 annonces) — appliqué mais écart de 55 % à la référence : relecture humaine conseillée

## À vérifier manuellement

- **Intel Core i9-12900K** [prix-rejete] : écart de 147 % à la référence (260 € -> 641.84 €), au-delà de 60 %
- **Intel Core i7-10700K** [prix-rejete] : écart de 63 % à la référence (175 € -> 284.4 €), au-delà de 60 %
- **AMD Ryzen 9 5900X** [prix-rejete] : écart de 151 % à la référence (280 € -> 703.9 €), au-delà de 60 %
- **RTX 4070** [prix-rejete] : écart de 126 % à la référence (510 € -> 1152.91 €), au-delà de 60 %
- **RTX 4080 Super** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i9-10900K** [prix-rejete] : écart de 123 % à la référence (225 € -> 501.71 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 173 % à la référence (355 € -> 969.96 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 200 % à la référence (250 € -> 750.86 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 194 % à la référence (720 € -> 2116.5 €), au-delà de 60 %
- **RTX 5070 Ti** [prix-rejete] : écart de 297 % à la référence (1000 € -> 3970.21 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 238 % à la référence (130 € -> 439.22 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 136 % à la référence (340 € -> 802.31 €), au-delà de 60 %
- **RTX 5060** [prix-rejete] : écart de 115 % à la référence (430 € -> 923.7 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 79 % à la référence (660 € -> 1184.12 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 211 % à la référence (1250 € -> 3883.31 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 177 % à la référence (205 € -> 567.01 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 290 % à la référence (260 € -> 1014.59 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 153 % à la référence (180 € -> 454.62 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 139 % à la référence (180 € -> 430.12 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 71 % à la référence (270 € -> 460.4 €), au-delà de 60 %
- **RTX 3070** [prix-rejete] : écart de 64 % à la référence (295 € -> 484.39 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 125 % à la référence (78 € -> 175.42 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **RTX 3070 Ti** [prix-rejete] : écart de 114 % à la référence (320 € -> 686.32 €), au-delà de 60 %
- **AMD Ryzen 5 3600X** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 88 % à la référence (510 € -> 956.38 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 159 % à la référence (660 € -> 1707.74 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [ecart-notable] : appliqué mais écart de 60 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 60 % à la référence (280 € -> 448.81 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 137 % à la référence (175 € -> 414.53 €), au-delà de 60 %
- **RX 7600** [prix-rejete] : écart de 115 % à la référence (275 € -> 592.2 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 154 % à la référence (172 € -> 436.42 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 68 % à la référence (155 € -> 260.7 €), au-delà de 60 %
- **RX 6650 XT** [prix-rejete] : écart de 90 % à la référence (280 € -> 531.61 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 228 % à la référence (1150 € -> 3772.48 €), au-delà de 60 %
- **RTX 2070** [prix-rejete] : écart de 108 % à la référence (175 € -> 364.17 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 76 % à la référence (200 € -> 351.75 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 227 % à la référence (108 € -> 353.5 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 97 % à la référence (185 € -> 363.7 €), au-delà de 60 %
- **RTX 2080 Super** [prix-rejete] : écart de 70 % à la référence (260 € -> 442.63 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 88 % à la référence (48 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 69 % à la référence (45 € -> 75.9 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 155 % à la référence (88 € -> 224.58 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 111 % à la référence (165 € -> 347.62 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 117 % à la référence (300 € -> 652.15 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 142 % à la référence (33 € -> 79.99 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [prix-rejete] : écart de 93 % à la référence (250 € -> 481.82 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 211 % à la référence (68 € -> 211.37 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 214 % à la référence (88 € -> 276.31 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 259 % à la référence (98 € -> 351.94 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 165 % à la référence (122 € -> 323.31 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 148 % à la référence (180 € -> 446.09 €), au-delà de 60 %
- **Intel Core i7-8700K** [ecart-notable] : appliqué mais écart de 44 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700K** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 580** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 42 % à la référence : relecture humaine conseillée
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 259 % à la référence (90 € -> 323.32 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 97 % à la référence (65 € -> 127.75 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 414 % à la référence (42 € -> 215.68 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 165 % à la référence (42 € -> 111.44 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 544 % à la référence (27 € -> 173.9 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 110 % à la référence (47 € -> 98.82 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 506 % à la référence (28 € -> 169.82 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i7-2600K** [prix-rejete] : écart de 294 % à la référence (22 € -> 86.62 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 145 % à la référence (30 € -> 73.5 €), au-delà de 60 %
- **Intel Core i3-7100** [prix-rejete] : écart de 84 % à la référence (11.16 € -> 20.58 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 440 % à la référence (25 € -> 135.12 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 183 % à la référence (25 € -> 70.73 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 75 % à la référence (28 € -> 49.06 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 212 % à la référence (36 € -> 112.33 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 100 % à la référence (20 € -> 40.06 €), au-delà de 60 %
- **GTX 570** [prix-rejete] : écart de 652 % à la référence (18 € -> 135.41 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 90 % à la référence (1.3 € -> 2.4694 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 9 annonce(s), 3 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **Intel Core i3-4170** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-4440** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-5820K** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-10900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
