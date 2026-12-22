# Rapport de l'agent quotidien — 2026-12-22

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/50987472442))
- Début : 2026-12-22 07:09 (Paris) · Fin : 2026-12-22 07:11 (Paris) · Durée : 107 s
- Échéance de travail : 2026-12-22 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 218 |
| Prix vérifiés (données reçues) | 105 |
| Prix mis à jour | 40 (dont 26 à relire) |
| En attente de confirmation (saut > 15 %) | 8 |
| Données insuffisantes (valeur conservée) | 111 |
| Rejetés (écart aberrant, valeur conservée) | 59 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 2 |
| Composants manquants détectés mais non ajoutés | 10 |
| Prix absents ou obsolètes (> 45 jours) | 101 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 432 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 59 prix rejeté(s) comme aberrants (valeur conservée)

## Composants ajoutés

- **Intel Core i5-7400** (cpu) : 72.56 € (61.68 €–83.44 €), confiance moyenne, 9 annonces / 4 vendeurs, attributs estimés : tier, faciliteRevente, decoteAnciennete, socket
- **Intel Core i3-4150** (cpu) : 9.49 € (8.07 €–10.91 €), confiance moyenne, 7 annonces / 6 vendeurs, attributs estimés : tier, faciliteRevente, decoteAnciennete, socket

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 3.0319 €/Go, 20 annonces) — écart de 133 % à la référence (1.3 € -> 3.0319 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 4.7675 €/Go, 23 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0364 €/Go, 27 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1616 €/Go, 61 annonces) — appliqué mais écart de 41 % à la référence : relecture humaine conseillée
- **stockage:nvme** : rejete (mesuré 0.2274 €/Go, 49 annonces) — écart de 98 % à la référence (0.115 € -> 0.2274 €), au-delà de 60 %

## À vérifier manuellement

- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 174 % à la référence (355 € -> 972.96 €), au-delà de 60 %
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 182 % à la référence (205 € -> 577.16 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 153 % à la référence (180 € -> 456.02 €), au-delà de 60 %
- **Radeon Vega 56** [prix-rejete] : écart de 375 % à la référence (68 € -> 323.32 €), au-delà de 60 %
- **GTX 570** [prix-rejete] : écart de 652 % à la référence (18 € -> 135.41 €), au-delà de 60 %
- **GTX 980 Ti** [prix-rejete] : écart de 118 % à la référence (105 € -> 228.78 €), au-delà de 60 %
- **Intel Core i7-2600K** [prix-rejete] : écart de 295 % à la référence (22 € -> 86.81 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 140 % à la référence (180 € -> 431.45 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 207 % à la référence (250 € -> 767.97 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 239 % à la référence (130 € -> 440.16 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 253 % à la référence (340 € -> 1198.86 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 197 % à la référence (1250 € -> 3717.29 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 216 % à la référence (260 € -> 822.56 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 63 % à la référence (270 € -> 440.2 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 50 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 146 % à la référence (78 € -> 192.06 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 124 % à la référence (320 € -> 715.29 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 88 % à la référence (510 € -> 959.33 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 185 % à la référence (660 € -> 1882 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 115 % à la référence (85 € -> 182.7 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 114 % à la référence (175 € -> 373.9 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **RX 7600** [prix-rejete] : écart de 72 % à la référence (275 € -> 472.75 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 154 % à la référence (172 € -> 437.12 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 61 % à la référence (155 € -> 250.3 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 344 % à la référence (1150 € -> 5101.09 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 67 % à la référence (200 € -> 333.1 €), au-delà de 60 %
- **GTX 1660 Super** [prix-rejete] : écart de 60 % à la référence (140 € -> 224.3 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 227 % à la référence (108 € -> 353.5 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 88 % à la référence (48 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 75 % à la référence (45 € -> 78.7 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 108 % à la référence (88 € -> 182.7 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 120 % à la référence (165 € -> 363.03 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 112 % à la référence (300 € -> 636 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 143 % à la référence (33 € -> 80.13 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [prix-rejete] : écart de 98 % à la référence (250 € -> 496 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 201 % à la référence (68 € -> 204.87 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 214 % à la référence (88 € -> 276.31 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 256 % à la référence (98 € -> 348.57 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 157 % à la référence (122 € -> 313.96 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 152 % à la référence (180 € -> 454.32 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RX 580** [prix-rejete] : écart de 69 % à la référence (85 € -> 143.7 €), au-delà de 60 %
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 431 % à la référence (42 € -> 223.06 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 220 % à la référence (42 € -> 134.26 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 532 % à la référence (27 € -> 170.67 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 135 % à la référence (47 € -> 110.49 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 506 % à la référence (28 € -> 169.82 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 145 % à la référence (30 € -> 73.5 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 439 % à la référence (25 € -> 134.7 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 183 % à la référence (25 € -> 70.73 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 81 % à la référence (28 € -> 50.62 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 207 % à la référence (36 € -> 110.46 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 133 % à la référence (1.3 € -> 3.0319 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 98 % à la référence (0.115 € -> 0.2274 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 11 annonce(s), 4 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **RX 9060 XT** [composant-manquant] : 6 annonce(s), 3 vendeur(s) — prix d'occasion (1099.27 €) supérieur au prix neuf demandé (989.6 €)
- **Intel Core i3-3240** [composant-manquant] : 5 annonce(s), 3 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-3220** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-4690** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
