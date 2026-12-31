# Rapport de l'agent quotidien — 2026-12-31

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/52913604676))
- Début : 2026-12-31 07:09 (Paris) · Fin : 2026-12-31 07:11 (Paris) · Durée : 104 s
- Échéance de travail : 2026-12-31 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 219 |
| Prix vérifiés (données reçues) | 124 |
| Prix mis à jour | 41 (dont 25 à relire) |
| En attente de confirmation (saut > 15 %) | 0 |
| Données insuffisantes (valeur conservée) | 95 |
| Rejetés (écart aberrant, valeur conservée) | 86 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 107 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 438 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 86 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.8306 €/Go, 18 annonces) — écart de 118 % à la référence (1.3 € -> 2.8306 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 5.6022 €/Go, 16 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0352 €/Go, 25 annonces) — appliqué
- **stockage:ssd** : rejete (mesuré 0.1914 €/Go, 58 annonces) — écart de 66 % à la référence (0.115 € -> 0.1914 €), au-delà de 60 %
- **stockage:nvme** : rejete (mesuré 0.2153 €/Go, 41 annonces) — écart de 87 % à la référence (0.115 € -> 0.2153 €), au-delà de 60 %

## À vérifier manuellement

- **AMD Ryzen 7 5800X3D** [prix-rejete] : écart de 111 % à la référence (370 € -> 779.78 €), au-delà de 60 %
- **AMD Ryzen 5 5600** [prix-rejete] : écart de 236 % à la référence (85 € -> 285.41 €), au-delà de 60 %
- **AMD Ryzen 5 5600X** [prix-rejete] : écart de 124 % à la référence (130 € -> 291.38 €), au-delà de 60 %
- **AMD Ryzen 5 7600** [prix-rejete] : écart de 129 % à la référence (130 € -> 298.33 €), au-delà de 60 %
- **AMD Ryzen 9 7900X** [prix-rejete] : écart de 119 % à la référence (250 € -> 546.34 €), au-delà de 60 %
- **RTX 4060** [prix-rejete] : écart de 260 % à la référence (240 € -> 864.92 €), au-delà de 60 %
- **AMD Ryzen 9 5900X** [prix-rejete] : écart de 103 % à la référence (280 € -> 569.14 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 158 % à la référence (280 € -> 723.01 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 170 % à la référence (250 € -> 675.34 €), au-delà de 60 %
- **Intel Core i9-10900K** [prix-rejete] : écart de 139 % à la référence (225 € -> 536.82 €), au-delà de 60 %
- **RX 5600 XT** [prix-rejete] : écart de 90 % à la référence (130 € -> 246.45 €), au-delà de 60 %
- **GTX 980 Ti** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **Intel Core i5-3570K** [prix-rejete] : écart de 93 % à la référence (30 € -> 57.93 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 145 % à la référence (355 € -> 869.12 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 181 % à la référence (720 € -> 2024.72 €), au-delà de 60 %
- **RTX 5070 Ti** [prix-rejete] : écart de 300 % à la référence (1000 € -> 3996.66 €), au-delà de 60 %
- **RTX 4070** [prix-rejete] : écart de 101 % à la référence (510 € -> 1026.7 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 171 % à la référence (130 € -> 351.83 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 143 % à la référence (340 € -> 824.62 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 193 % à la référence (440 € -> 1289.41 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 220 % à la référence (1250 € -> 4000 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 154 % à la référence (205 € -> 520.28 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 299 % à la référence (260 € -> 1038.2 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 123 % à la référence (180 € -> 401.14 €), au-delà de 60 %
- **AMD Ryzen 5 7600X** [prix-rejete] : écart de 138 % à la référence (128 € -> 304.14 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 141 % à la référence (160 € -> 385.29 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 102 % à la référence (225 € -> 455.5 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 116 % à la référence (78 € -> 168.65 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 112 % à la référence (320 € -> 678.01 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 96 % à la référence (510 € -> 1001.16 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 153 % à la référence (660 € -> 1670.56 €), au-delà de 60 %
- **AMD Ryzen 5 3600X** [prix-rejete] : écart de 83 % à la référence (68 € -> 124.46 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [prix-rejete] : écart de 136 % à la référence (90 € -> 212.2 €), au-delà de 60 %
- **RTX 3080 Ti** [prix-rejete] : écart de 68 % à la référence (560 € -> 942.5 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 138 % à la référence (175 € -> 415.91 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RX 7600** [prix-rejete] : écart de 96 % à la référence (275 € -> 538.32 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 111 % à la référence (172 € -> 362.13 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 93 % à la référence (130 € -> 250.3 €), au-delà de 60 %
- **RX 6600 XT** [ecart-notable] : appliqué mais écart de 42 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 311 % à la référence (950 € -> 3906.43 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 77 % à la référence (200 € -> 353.5 €), au-delà de 60 %
- **GTX 1660 Super** [prix-rejete] : écart de 75 % à la référence (140 € -> 244.37 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 190 % à la référence (108 € -> 312.74 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 122 % à la référence (185 € -> 410.87 €), au-delà de 60 %
- **RTX 2080 Super** [prix-rejete] : écart de 73 % à la référence (260 € -> 450.07 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 135 % à la référence (46 € -> 108.29 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 109 % à la référence (48 € -> 100.47 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [prix-rejete] : écart de 198 % à la référence (42 € -> 125.32 €), au-delà de 60 %
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 148 % à la référence (58 € -> 143.66 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 136 % à la référence (45 € -> 106.31 €), au-delà de 60 %
- **Intel Core i7-10700K** [prix-rejete] : écart de 63 % à la référence (175 € -> 284.4 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 75 % à la référence (88 € -> 154.1 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 138 % à la référence (165 € -> 392.96 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 118 % à la référence (300 € -> 654.48 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 166 % à la référence (33 € -> 87.9 €), au-delà de 60 %
- **Intel Core i7-9700K** [prix-rejete] : écart de 82 % à la référence (165 € -> 300.35 €), au-delà de 60 %
- **Intel Core i9-9900K** [prix-rejete] : écart de 94 % à la référence (250 € -> 484.48 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 220 % à la référence (88 € -> 281.62 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 274 % à la référence (68 € -> 254.58 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 236 % à la référence (98 € -> 329.69 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 155 % à la référence (122 € -> 311.68 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 151 % à la référence (180 € -> 451.96 €), au-delà de 60 %
- **Intel Core i7-8700K** [prix-rejete] : écart de 75 % à la référence (115 € -> 201.42 €), au-delà de 60 %
- **Intel Core i7-6700K** [prix-rejete] : écart de 69 % à la référence (58 € -> 98.09 €), au-delà de 60 %
- **Intel Core i5-7500** [prix-rejete] : écart de 64 % à la référence (40 € -> 65.74 €), au-delà de 60 %
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [prix-rejete] : écart de 109 % à la référence (85 € -> 177.4 €), au-delà de 60 %
- **RX 580** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [prix-rejete] : écart de 71 % à la référence (75 € -> 128.49 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 41 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 246 % à la référence (90 € -> 311.54 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 105 % à la référence (65 € -> 132.95 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 340 % à la référence (42 € -> 184.82 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 273 % à la référence (42 € -> 156.7 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 135 % à la référence (47 € -> 110.31 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 531 % à la référence (28 € -> 176.56 €), au-delà de 60 %
- **Intel Core i7-2600K** [prix-rejete] : écart de 294 % à la référence (22 € -> 86.62 €), au-delà de 60 %
- **Intel Core i3-7100** [prix-rejete] : écart de 73 % à la référence (11.16 € -> 19.36 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 454 % à la référence (25 € -> 138.45 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 780 Ti** [prix-rejete] : écart de 464 % à la référence (38 € -> 214.37 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 183 % à la référence (25 € -> 70.73 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 94 % à la référence (28 € -> 54.26 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 328 % à la référence (36 € -> 154.03 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 86 % à la référence (27 € -> 50.1 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 99 % à la référence (20 € -> 39.9 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **Radeon HD 6870** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 118 % à la référence (1.3 € -> 2.8306 €), au-delà de 60 %
- **stockage:ssd** [prix-rejete] : écart de 66 % à la référence (0.115 € -> 0.1914 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 87 % à la référence (0.115 € -> 0.2153 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 8 annonce(s), 2 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **AMD Ryzen 5 7500F** [composant-manquant] : 6 annonce(s), 3 vendeur(s) — prix d'occasion (282.43 €) supérieur au prix neuf demandé (257.65 €)
- **AMD Ryzen 5 8400F** [composant-manquant] : 6 annonce(s), 2 vendeur(s) — seulement 2 vendeur(s) distinct(s) (minimum 3)
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2120** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-4770** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-12700KF** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
