# Rapport de l'agent quotidien — 2026-12-27

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/52066958286))
- Début : 2026-12-27 07:09 (Paris) · Fin : 2026-12-27 07:11 (Paris) · Durée : 99 s
- Échéance de travail : 2026-12-27 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 219 |
| Prix vérifiés (données reçues) | 117 |
| Prix mis à jour | 47 (dont 30 à relire) |
| En attente de confirmation (saut > 15 %) | 1 |
| Données insuffisantes (valeur conservée) | 102 |
| Rejetés (écart aberrant, valeur conservée) | 72 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 98 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 438 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 72 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.5113 €/Go, 20 annonces) — écart de 93 % à la référence (1.3 € -> 2.5113 €), au-delà de 60 %
- **ram:ddr4** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.033 €/Go, 26 annonces) — appliqué
- **stockage:ssd** : rejete (mesuré 0.1914 €/Go, 61 annonces) — écart de 66 % à la référence (0.115 € -> 0.1914 €), au-delà de 60 %
- **stockage:nvme** : rejete (mesuré 0.2035 €/Go, 42 annonces) — écart de 77 % à la référence (0.115 € -> 0.2035 €), au-delà de 60 %

## À vérifier manuellement

- **RX 6600 XT** [prix-rejete] : écart de 62 % à la référence (300 € -> 486.1 €), au-delà de 60 %
- **RTX 4070** [prix-rejete] : écart de 101 % à la référence (510 € -> 1027.08 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 146 % à la référence (355 € -> 871.98 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 209 % à la référence (250 € -> 773.48 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 190 % à la référence (720 € -> 2085.68 €), au-delà de 60 %
- **RTX 5070 Ti** [prix-rejete] : écart de 293 % à la référence (1000 € -> 3927.92 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 163 % à la référence (130 € -> 342.25 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 143 % à la référence (340 € -> 824.62 €), au-delà de 60 %
- **RTX 5060** [prix-rejete] : écart de 114 % à la référence (430 € -> 921.68 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 99 % à la référence (660 € -> 1312.38 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 220 % à la référence (1250 € -> 4000 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 149 % à la référence (205 € -> 509.74 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 302 % à la référence (260 € -> 1044.94 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 153 % à la référence (180 € -> 454.62 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 128 % à la référence (160 € -> 364.8 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 102 % à la référence (225 € -> 455.5 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 147 % à la référence (78 € -> 192.46 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 114 % à la référence (320 € -> 686.32 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600X** [prix-rejete] : écart de 83 % à la référence (68 € -> 124.46 €), au-delà de 60 %
- **RX 7800 XT** [prix-rejete] : écart de 87 % à la référence (510 € -> 956.1 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 153 % à la référence (660 € -> 1668.32 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [ecart-notable] : appliqué mais écart de 60 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 119 % à la référence (175 € -> 383.88 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **RX 7600** [prix-rejete] : écart de 115 % à la référence (275 € -> 591.04 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **Intel Core i9-12900K** [prix-rejete] : écart de 146 % à la référence (260 € -> 640.76 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 61 % à la référence (155 € -> 250.3 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 296 % à la référence (950 € -> 3759.8 €), au-delà de 60 %
- **RTX 2070** [prix-rejete] : écart de 108 % à la référence (175 € -> 363.86 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 76 % à la référence (200 € -> 351.75 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 43 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 208 % à la référence (108 € -> 332.47 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 118 % à la référence (185 € -> 403.49 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 109 % à la référence (48 € -> 100.47 €), au-delà de 60 %
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 115 % à la référence (58 € -> 124.46 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 173 % à la référence (45 € -> 123.07 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **Intel Core i7-10700K** [prix-rejete] : écart de 63 % à la référence (175 € -> 284.4 €), au-delà de 60 %
- **Intel Core i9-10900K** [prix-rejete] : écart de 122 % à la référence (225 € -> 500.02 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 185 % à la référence (88 € -> 250.86 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 102 % à la référence (165 € -> 333.1 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 117 % à la référence (300 € -> 652.06 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 174 % à la référence (33 € -> 90.46 €), au-delà de 60 %
- **Intel Core i7-9700K** [prix-rejete] : écart de 82 % à la référence (165 € -> 300.35 €), au-delà de 60 %
- **Intel Core i9-9900K** [prix-rejete] : écart de 91 % à la référence (250 € -> 477.54 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 202 % à la référence (68 € -> 205.17 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 228 % à la référence (88 € -> 288.89 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 226 % à la référence (98 € -> 319.62 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 152 % à la référence (122 € -> 306.83 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 159 % à la référence (180 € -> 465.7 €), au-delà de 60 %
- **Intel Core i7-8700K** [ecart-notable] : appliqué mais écart de 44 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700K** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **RX 580** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [prix-rejete] : écart de 89 % à la référence (75 € -> 142.06 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 41 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 197 % à la référence (90 € -> 267.42 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 44 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 340 % à la référence (42 € -> 184.78 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 165 % à la référence (42 € -> 111.44 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 539 % à la référence (27 € -> 172.51 €), au-delà de 60 %
- **Intel Core i7-3770K** [prix-rejete] : écart de 77 % à la référence (48 € -> 84.94 €), au-delà de 60 %
- **Intel Core i7-6700** [prix-rejete] : écart de 110 % à la référence (47 € -> 98.67 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 506 % à la référence (28 € -> 169.82 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i7-2600K** [prix-rejete] : écart de 295 % à la référence (22 € -> 86.81 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 182 % à la référence (30 € -> 84.67 €), au-delà de 60 %
- **Intel Core i3-7100** [prix-rejete] : écart de 84 % à la référence (11.16 € -> 20.58 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 440 % à la référence (25 € -> 134.89 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 332 % à la référence (25 € -> 108.04 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 211 % à la référence (36 € -> 111.96 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 75 % à la référence (28 € -> 49.06 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 112 % à la référence (20 € -> 42.43 €), au-delà de 60 %
- **GTX 570** [prix-rejete] : écart de 652 % à la référence (18 € -> 135.41 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 93 % à la référence (1.3 € -> 2.5113 €), au-delà de 60 %
- **stockage:ssd** [prix-rejete] : écart de 66 % à la référence (0.115 € -> 0.1914 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 77 % à la référence (0.115 € -> 0.2035 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 7 annonce(s), 2 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **AMD Ryzen 7 1700X** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **AMD Ryzen 5 8500G** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **AMD Ryzen 5 2400G** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-9700** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
