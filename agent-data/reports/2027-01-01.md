# Rapport de l'agent quotidien — 2027-01-01

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/53098668550))
- Début : 2027-01-01 07:09 (Paris) · Fin : 2027-01-01 07:11 (Paris) · Durée : 95 s
- Échéance de travail : 2027-01-01 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 219 |
| Prix vérifiés (données reçues) | 121 |
| Prix mis à jour | 42 (dont 26 à relire) |
| En attente de confirmation (saut > 15 %) | 2 |
| Données insuffisantes (valeur conservée) | 98 |
| Rejetés (écart aberrant, valeur conservée) | 79 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 108 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 438 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 79 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 4.3869 €/Go, 17 annonces) — écart de 237 % à la référence (1.3 € -> 4.3869 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 5.6022 €/Go, 16 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0352 €/Go, 25 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1598 €/Go, 54 annonces) — appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **stockage:nvme** : rejete (mesuré 0.2358 €/Go, 39 annonces) — écart de 105 % à la référence (0.115 € -> 0.2358 €), au-delà de 60 %

## À vérifier manuellement

- **Intel Core Ultra 7 265K** [prix-rejete] : écart de 164 % à la référence (255 € -> 673.08 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 149 % à la référence (355 € -> 885.49 €), au-delà de 60 %
- **AMD Ryzen 7 5800X3D** [prix-rejete] : écart de 112 % à la référence (370 € -> 784.01 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 170 % à la référence (250 € -> 675.34 €), au-delà de 60 %
- **RTX 4060** [prix-rejete] : écart de 215 % à la référence (280 € -> 883.28 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 222 % à la référence (720 € -> 2317.22 €), au-delà de 60 %
- **RTX 5070 Ti** [prix-rejete] : écart de 324 % à la référence (1000 € -> 4244.74 €), au-delà de 60 %
- **RTX 4070** [prix-rejete] : écart de 77 % à la référence (510 € -> 904.3 €), au-delà de 60 %
- **AMD Ryzen 5 5600** [prix-rejete] : écart de 239 % à la référence (85 € -> 288.5 €), au-delà de 60 %
- **AMD Ryzen 5 5600X** [prix-rejete] : écart de 126 % à la référence (130 € -> 293.33 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 174 % à la référence (130 € -> 355.94 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 143 % à la référence (340 € -> 824.62 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 307 % à la référence (440 € -> 1792.67 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 283 % à la référence (1250 € -> 4786.7 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 7600** [prix-rejete] : écart de 131 % à la référence (130 € -> 300.34 €), au-delà de 60 %
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 164 % à la référence (205 € -> 541.25 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 218 % à la référence (260 € -> 827.89 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 155 % à la référence (180 € -> 459 €), au-delà de 60 %
- **AMD Ryzen 5 7600X** [prix-rejete] : écart de 151 % à la référence (128 € -> 321.52 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 158 % à la référence (160 € -> 413.17 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 89 % à la référence (225 € -> 424.9 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 116 % à la référence (78 € -> 168.65 €), au-delà de 60 %
- **AMD Ryzen 9 5900X** [prix-rejete] : écart de 81 % à la référence (280 € -> 505.73 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 134 % à la référence (320 € -> 749.1 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600X** [prix-rejete] : écart de 83 % à la référence (68 € -> 124.46 €), au-delà de 60 %
- **AMD Ryzen 9 7900X** [prix-rejete] : écart de 119 % à la référence (250 € -> 546.34 €), au-delà de 60 %
- **RX 7800 XT** [prix-rejete] : écart de 96 % à la référence (510 € -> 1001.16 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 164 % à la référence (660 € -> 1743.97 €), au-delà de 60 %
- **RTX 3080 Ti** [ecart-notable] : appliqué mais écart de 60 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [prix-rejete] : écart de 141 % à la référence (90 € -> 217.18 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 160 % à la référence (280 € -> 726.98 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RTX 3050** [prix-rejete] : écart de 101 % à la référence (175 € -> 351.64 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 141 % à la référence (172 € -> 414.7 €), au-delà de 60 %
- **RX 7600** [prix-rejete] : écart de 90 % à la référence (275 € -> 523.78 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 93 % à la référence (130 € -> 250.3 €), au-delà de 60 %
- **RX 6600 XT** [ecart-notable] : appliqué mais écart de 42 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 440 % à la référence (950 € -> 5134.3 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 77 % à la référence (200 € -> 353.5 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RTX 2080** [prix-rejete] : écart de 149 % à la référence (185 € -> 461.42 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 227 % à la référence (108 € -> 353.5 €), au-delà de 60 %
- **RTX 2080 Super** [prix-rejete] : écart de 72 % à la référence (260 € -> 446.22 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 109 % à la référence (48 € -> 100.47 €), au-delà de 60 %
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 136 % à la référence (58 € -> 136.78 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [prix-rejete] : écart de 216 % à la référence (42 € -> 132.9 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 75 % à la référence (45 € -> 78.7 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **Intel Core i7-10700K** [prix-rejete] : écart de 63 % à la référence (175 € -> 284.4 €), au-delà de 60 %
- **GTX 1660** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **RX 5700 XT** [prix-rejete] : écart de 138 % à la référence (165 € -> 392.96 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 118 % à la référence (300 € -> 654.48 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 169 % à la référence (33 € -> 88.85 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [prix-rejete] : écart de 82 % à la référence (165 € -> 300.35 €), au-delà de 60 %
- **Intel Core i9-9900K** [prix-rejete] : écart de 94 % à la référence (250 € -> 484.48 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 285 % à la référence (68 € -> 261.66 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 258 % à la référence (88 € -> 315.12 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 263 % à la référence (98 € -> 355.45 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 155 % à la référence (122 € -> 310.55 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 154 % à la référence (180 € -> 457.26 €), au-delà de 60 %
- **Intel Core i7-8700K** [prix-rejete] : écart de 99 % à la référence (115 € -> 228.74 €), au-delà de 60 %
- **Intel Core i7-6700K** [prix-rejete] : écart de 69 % à la référence (58 € -> 98.09 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [prix-rejete] : écart de 104 % à la référence (85 € -> 173.05 €), au-delà de 60 %
- **RX 580** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [prix-rejete] : écart de 79 % à la référence (75 € -> 133.92 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 293 % à la référence (90 € -> 353.5 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 434 % à la référence (42 € -> 224.48 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 165 % à la référence (42 € -> 111.44 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 147 % à la référence (47 € -> 115.92 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 671 % à la référence (28 € -> 215.89 €), au-delà de 60 %
- **Intel Core i7-2600K** [prix-rejete] : écart de 280 % à la référence (22 € -> 83.64 €), au-delà de 60 %
- **GTX 760** [prix-rejete] : écart de 542 % à la référence (25 € -> 160.62 €), au-delà de 60 %
- **GTX 770** [prix-rejete] : écart de 184 % à la référence (27 € -> 76.56 €), au-delà de 60 %
- **GTX 780 Ti** [prix-rejete] : écart de 499 % à la référence (38 € -> 227.45 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 670** [prix-rejete] : écart de 94 % à la référence (28 € -> 54.26 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 411 % à la référence (36 € -> 184 €), au-delà de 60 %
- **GTX 660** [prix-rejete] : écart de 82 % à la référence (25 € -> 45.42 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **Radeon HD 6870** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **ram:ddr3** [prix-rejete] : écart de 237 % à la référence (1.3 € -> 4.3869 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 105 % à la référence (0.115 € -> 0.2358 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 8 annonce(s), 2 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **AMD Ryzen 5 7500F** [composant-manquant] : 6 annonce(s), 3 vendeur(s) — prix d'occasion (285.48 €) supérieur au prix neuf demandé (257.65 €)
- **AMD Ryzen 5 8400F** [composant-manquant] : 5 annonce(s), 2 vendeur(s) — seulement 5 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i5-4440** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-4130** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-3220** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-4770** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
