# Rapport de l'agent quotidien — 2026-12-28

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/52237059098))
- Début : 2026-12-28 07:09 (Paris) · Fin : 2026-12-28 07:11 (Paris) · Durée : 103 s
- Échéance de travail : 2026-12-28 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 219 |
| Prix vérifiés (données reçues) | 115 |
| Prix mis à jour | 48 (dont 31 à relire) |
| En attente de confirmation (saut > 15 %) | 1 |
| Données insuffisantes (valeur conservée) | 104 |
| Rejetés (écart aberrant, valeur conservée) | 68 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 102 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 438 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 68 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.8306 €/Go, 17 annonces) — écart de 118 % à la référence (1.3 € -> 2.8306 €), au-delà de 60 %
- **ram:ddr4** : en-attente-confirmation (mesuré 4.9791 €/Go, 17 annonces) — saut de 16 % (5.95 € -> 4.9791 €) : appliqué seulement s'il est confirmé au prochain run
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0344 €/Go, 25 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.169 €/Go, 56 annonces) — appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **stockage:nvme** : rejete (mesuré 0.2298 €/Go, 39 annonces) — écart de 100 % à la référence (0.115 € -> 0.2298 €), au-delà de 60 %

## À vérifier manuellement

- **RTX 2080 Super** [prix-rejete] : écart de 99 % à la référence (260 € -> 516.7 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 173 % à la référence (355 € -> 968.87 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 244 % à la référence (250 € -> 859.42 €), au-delà de 60 %
- **RTX 5070** [prix-rejete] : écart de 262 % à la référence (720 € -> 2606.39 €), au-delà de 60 %
- **RTX 5070 Ti** [prix-rejete] : écart de 324 % à la référence (1000 € -> 4244.74 €), au-delà de 60 %
- **RTX 4070** [prix-rejete] : écart de 64 % à la référence (510 € -> 836.47 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 188 % à la référence (130 € -> 374.28 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 212 % à la référence (340 € -> 1061.57 €), au-delà de 60 %
- **RTX 5060** [prix-rejete] : écart de 182 % à la référence (430 € -> 1212.74 €), au-delà de 60 %
- **RTX 5080** [prix-rejete] : écart de 295 % à la référence (1250 € -> 4939.57 €), au-delà de 60 %
- **RTX 5060 Ti** [prix-rejete] : écart de 185 % à la référence (660 € -> 1883.47 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 176 % à la référence (205 € -> 566.39 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 193 % à la référence (260 € -> 761.7 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 153 % à la référence (180 € -> 454.62 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 156 % à la référence (160 € -> 409.22 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 87 % à la référence (225 € -> 419.8 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [ecart-notable] : appliqué mais écart de 26 % à la référence : relecture humaine conseillée
- **RTX 3070 Ti** [prix-rejete] : écart de 116 % à la référence (320 € -> 692.26 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600X** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 95 % à la référence (510 € -> 993.95 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 161 % à la référence (660 € -> 1725.41 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [ecart-notable] : appliqué mais écart de 60 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 114 % à la référence (175 € -> 373.9 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **RX 7600** [prix-rejete] : écart de 72 % à la référence (275 € -> 474.04 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 117 % à la référence (172 € -> 372.95 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 101 % à la référence (130 € -> 260.69 €), au-delà de 60 %
- **RX 6600 XT** [ecart-notable] : appliqué mais écart de 41 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 435 % à la référence (950 € -> 5079.66 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 76 % à la référence (200 € -> 351.75 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 219 % à la référence (108 € -> 344.39 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 148 % à la référence (185 € -> 458.9 €), au-delà de 60 %
- **GTX 1660 Super** [prix-rejete] : écart de 74 % à la référence (140 € -> 243.41 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 132 % à la référence (46 € -> 106.93 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 88 % à la référence (48 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 204 % à la référence (45 € -> 136.75 €), au-delà de 60 %
- **Intel Core i7-10700K** [prix-rejete] : écart de 63 % à la référence (175 € -> 284.4 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RX 5700 XT** [prix-rejete] : écart de 138 % à la référence (165 € -> 392.96 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 117 % à la référence (300 € -> 652.06 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 142 % à la référence (33 € -> 79.99 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [prix-rejete] : écart de 82 % à la référence (165 € -> 300.35 €), au-delà de 60 %
- **Intel Core i9-9900K** [prix-rejete] : écart de 94 % à la référence (250 € -> 484.48 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 285 % à la référence (68 € -> 261.73 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 256 % à la référence (88 € -> 313.31 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 262 % à la référence (98 € -> 355.13 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 152 % à la référence (122 € -> 307.19 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 147 % à la référence (180 € -> 445.06 €), au-delà de 60 %
- **Intel Core i7-8700K** [prix-rejete] : écart de 92 % à la référence (115 € -> 220.64 €), au-delà de 60 %
- **Intel Core i7-6700K** [prix-rejete] : écart de 68 % à la référence (58 € -> 97.7 €), au-delà de 60 %
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [prix-rejete] : écart de 155 % à la référence (85 € -> 216.36 €), au-delà de 60 %
- **RX 580** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [prix-rejete] : écart de 104 % à la référence (75 € -> 152.72 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 293 % à la référence (90 € -> 353.5 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 97 % à la référence (65 € -> 127.75 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 429 % à la référence (42 € -> 222.11 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 279 % à la référence (42 € -> 159.39 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 698 % à la référence (27 € -> 215.46 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **GTX 750 Ti** [prix-rejete] : écart de 666 % à la référence (28 € -> 214.5 €), au-delà de 60 %
- **Intel Core i7-6700** [prix-rejete] : écart de 135 % à la référence (47 € -> 110.25 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i7-2600K** [prix-rejete] : écart de 294 % à la référence (22 € -> 86.72 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 145 % à la référence (30 € -> 73.5 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 539 % à la référence (25 € -> 159.75 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 119 % à la référence (25 € -> 54.79 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 94 % à la référence (28 € -> 54.26 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 502 % à la référence (36 € -> 216.63 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 112 % à la référence (20 € -> 42.43 €), au-delà de 60 %
- **GTX 570** [prix-rejete] : écart de 729 % à la référence (18 € -> 149.3 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **Radeon HD 6870** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 118 % à la référence (1.3 € -> 2.8306 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 100 % à la référence (0.115 € -> 0.2298 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 9 annonce(s), 2 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i7-5820K** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **GTX 1050** [composant-manquant] : 4 annonce(s), 1 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 1 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i5-4440** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-12700KF** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-10900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-10900** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
