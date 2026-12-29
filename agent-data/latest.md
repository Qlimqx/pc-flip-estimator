# Rapport de l'agent quotidien — 2026-12-29

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/52461988424))
- Début : 2026-12-29 07:09 (Paris) · Fin : 2026-12-29 07:11 (Paris) · Durée : 93 s
- Échéance de travail : 2026-12-29 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 219 |
| Prix vérifiés (données reçues) | 119 |
| Prix mis à jour | 50 (dont 33 à relire) |
| En attente de confirmation (saut > 15 %) | 3 |
| Données insuffisantes (valeur conservée) | 100 |
| Rejetés (écart aberrant, valeur conservée) | 69 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 104 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 438 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 69 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 4.3869 €/Go, 19 annonces) — écart de 237 % à la référence (1.3 € -> 4.3869 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 5.6022 €/Go, 17 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0347 €/Go, 27 annonces) — appliqué
- **stockage:ssd** : rejete (mesuré 0.1914 €/Go, 61 annonces) — écart de 66 % à la référence (0.115 € -> 0.1914 €), au-delà de 60 %
- **stockage:nvme** : rejete (mesuré 0.2167 €/Go, 42 annonces) — écart de 88 % à la référence (0.115 € -> 0.2167 €), au-delà de 60 %

## À vérifier manuellement

- **GTX 780 Ti** [prix-rejete] : écart de 464 % à la référence (38 € -> 214.37 €), au-delà de 60 %
- **RX 5600 XT** [prix-rejete] : écart de 90 % à la référence (130 € -> 246.45 €), au-delà de 60 %
- **Intel Core i9-10900K** [prix-rejete] : écart de 137 % à la référence (225 € -> 532.5 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 173 % à la référence (355 € -> 968.87 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 244 % à la référence (250 € -> 859.42 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 182 % à la référence (720 € -> 2032.99 €), au-delà de 60 %
- **RTX 5070 Ti** [prix-rejete] : écart de 298 % à la référence (1000 € -> 3980.16 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 188 % à la référence (130 € -> 374.28 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 143 % à la référence (340 € -> 824.62 €), au-delà de 60 %
- **RTX 5060** [prix-rejete] : écart de 120 % à la référence (430 € -> 945.94 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 206 % à la référence (440 € -> 1346.92 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 219 % à la référence (1250 € -> 3986.06 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 176 % à la référence (205 € -> 566.39 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 285 % à la référence (260 € -> 1000.71 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 153 % à la référence (180 € -> 454.62 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 156 % à la référence (160 € -> 409.22 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 102 % à la référence (225 € -> 455.5 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [ecart-notable] : appliqué mais écart de 26 % à la référence : relecture humaine conseillée
- **RTX 3070 Ti** [prix-rejete] : écart de 122 % à la référence (320 € -> 709.56 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600X** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 95 % à la référence (510 € -> 993.12 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 161 % à la référence (660 € -> 1725.41 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **RTX 3080 Ti** [prix-rejete] : écart de 68 % à la référence (560 € -> 942.5 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 119 % à la référence (175 € -> 383.71 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RX 7600** [prix-rejete] : écart de 120 % à la référence (275 € -> 603.86 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 117 % à la référence (172 € -> 372.95 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 101 % à la référence (130 € -> 260.69 €), au-delà de 60 %
- **RX 6600 XT** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 431 % à la référence (950 € -> 5041.93 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 76 % à la référence (200 € -> 351.75 €), au-delà de 60 %
- **GTX 1660 Super** [prix-rejete] : écart de 62 % à la référence (140 € -> 226.9 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 190 % à la référence (108 € -> 312.74 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 148 % à la référence (185 € -> 458.9 €), au-delà de 60 %
- **RTX 2080 Super** [prix-rejete] : écart de 72 % à la référence (260 € -> 446.46 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 88 % à la référence (48 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 134 % à la référence (45 € -> 105.44 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **Intel Core i7-10700K** [prix-rejete] : écart de 63 % à la référence (175 € -> 284.4 €), au-delà de 60 %
- **GTX 1660** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RX 5700 XT** [prix-rejete] : écart de 138 % à la référence (165 € -> 392.96 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 117 % à la référence (300 € -> 651.78 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 142 % à la référence (33 € -> 79.99 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [prix-rejete] : écart de 82 % à la référence (165 € -> 300.35 €), au-delà de 60 %
- **Intel Core i9-9900K** [prix-rejete] : écart de 94 % à la référence (250 € -> 484.48 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 269 % à la référence (68 € -> 250.9 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 192 % à la référence (88 € -> 256.91 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 251 % à la référence (98 € -> 343.74 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 151 % à la référence (122 € -> 306.69 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 147 % à la référence (180 € -> 444.89 €), au-delà de 60 %
- **Intel Core i7-8700K** [ecart-notable] : appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700K** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [prix-rejete] : écart de 115 % à la référence (85 € -> 182.57 €), au-delà de 60 %
- **RX 580** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 58 % à la référence : relecture humaine conseillée
- **RX 480** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Radeon Vega 56** [prix-rejete] : écart de 293 % à la référence (90 € -> 353.5 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 960** [prix-rejete] : écart de 272 % à la référence (42 € -> 156.32 €), au-delà de 60 %
- **GTX 980** [prix-rejete] : écart de 414 % à la référence (42 € -> 215.68 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 550 % à la référence (27 € -> 175.4 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 112 % à la référence (47 € -> 99.83 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 542 % à la référence (28 € -> 179.77 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i7-2600K** [prix-rejete] : écart de 294 % à la référence (22 € -> 86.72 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 145 % à la référence (30 € -> 73.5 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 480 % à la référence (25 € -> 144.95 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 183 % à la référence (25 € -> 70.73 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 383 % à la référence (36 € -> 174.01 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 94 % à la référence (28 € -> 54.26 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 86 % à la référence (27 € -> 50.1 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 101 % à la référence (20 € -> 40.22 €), au-delà de 60 %
- **GTX 570** [prix-rejete] : écart de 652 % à la référence (18 € -> 135.41 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **Radeon HD 6870** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 237 % à la référence (1.3 € -> 4.3869 €), au-delà de 60 %
- **stockage:ssd** [prix-rejete] : écart de 66 % à la référence (0.115 € -> 0.1914 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 88 % à la référence (0.115 € -> 0.2167 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 9 annonce(s), 2 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i7-5820K** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **GTX 1050** [composant-manquant] : 4 annonce(s), 1 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 1 vendeur(s) distinct(s) (minimum 3)
- **RX 9060 XT** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-12700KF** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-10900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-10900** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-9900** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-11900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
