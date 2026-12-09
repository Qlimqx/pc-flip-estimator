# Rapport de l'agent quotidien — 2026-12-09

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/48240786009))
- Début : 2026-12-09 07:04 (Paris) · Fin : 2026-12-09 07:06 (Paris) · Durée : 108 s
- Échéance de travail : 2026-12-09 07:44 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 216 |
| Prix vérifiés (données reçues) | 96 |
| Prix mis à jour | 48 (dont 31 à relire) |
| En attente de confirmation (saut > 15 %) | 3 |
| Données insuffisantes (valeur conservée) | 119 |
| Rejetés (écart aberrant, valeur conservée) | 46 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 1 |
| Composants manquants détectés mais non ajoutés | 11 |
| Prix absents ou obsolètes (> 45 jours) | 89 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 430 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 46 prix rejeté(s) comme aberrants (valeur conservée)

## Composants ajoutés

- **GTX 260** (gpu) : 50 € (42.5 €–57.5 €), confiance moyenne, 6 annonces / 5 vendeurs, attributs estimés : tier, faciliteRevente, decoteAnciennete

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 3.9006 €/Go, 24 annonces) — écart de 200 % à la référence (1.3 € -> 3.9006 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour-a-verifier (mesuré 4.1172 €/Go, 13 annonces) — appliqué mais écart de 25 % à la référence : relecture humaine conseillée
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0342 €/Go, 32 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1666 €/Go, 52 annonces) — appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour (mesuré 0.1334 €/Go, 33 annonces) — appliqué

## À vérifier manuellement

- **AMD Ryzen 5 1600** [prix-rejete] : écart de 90 % à la référence (33 € -> 62.58 €), au-delà de 60 %
- **AMD Ryzen 9 7950X** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 155 % à la référence (250 € -> 638.34 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **RX 6600 XT** [prix-rejete] : écart de 62 % à la référence (300 € -> 486.1 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **GTX 780** [prix-rejete] : écart de 118 % à la référence (55 € -> 119.78 €), au-delà de 60 %
- **RTX 4090** [prix-rejete] : écart de 63 % à la référence (2350 € -> 3828.7 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 154 % à la référence (1250 € -> 3173.43 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 142 % à la référence (260 € -> 630.14 €), au-delà de 60 %
- **RTX 4070 Ti** [ecart-notable] : appliqué mais écart de 58 % à la référence : relecture humaine conseillée
- **RTX 3060 Ti** [prix-rejete] : écart de 77 % à la référence (270 € -> 478.64 €), au-delà de 60 %
- **RTX 3070** [prix-rejete] : écart de 70 % à la référence (260 € -> 442.75 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 69 % à la référence (58 € -> 97.92 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 109 % à la référence (320 € -> 669.7 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **RX 9070 XT** [prix-rejete] : écart de 128 % à la référence (660 € -> 1507.48 €), au-delà de 60 %
- **RTX 3080 Ti** [prix-rejete] : écart de 77 % à la référence (480 € -> 849 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 124 % à la référence (85 € -> 189.98 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 64 % à la référence (280 € -> 459.06 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **RTX 3050** [prix-rejete] : écart de 111 % à la référence (175 € -> 368.8 €), au-delà de 60 %
- **RTX 2060** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RX 6650 XT** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 189 % à la référence (1150 € -> 3325.28 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 71 % à la référence (200 € -> 341.55 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 49 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 189 % à la référence (108 € -> 312.48 €), au-delà de 60 %
- **RTX 2080** [prix-rejete] : écart de 79 % à la référence (185 € -> 331.44 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 73 % à la référence (52 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 127 % à la référence (48 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **Intel Core i5-10600K** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **GTX 1660** [prix-rejete] : écart de 108 % à la référence (88 € -> 182.7 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 123 % à la référence (300 € -> 668.4 €), au-delà de 60 %
- **Intel Core i3-10100F** [prix-rejete] : écart de 64 % à la référence (42 € -> 68.94 €), au-delà de 60 %
- **Intel Core i9-9900K** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **GTX 1650** [prix-rejete] : écart de 140 % à la référence (82 € -> 196.64 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 163 % à la référence (88 € -> 231.64 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 183 % à la référence (98 € -> 277.75 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 148 % à la référence (122 € -> 302.84 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 140 % à la référence (180 € -> 432.72 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **RX 580** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 320 % à la référence (42 € -> 176.5 €), au-delà de 60 %
- **RX 560** [prix-rejete] : écart de 101 % à la référence (40 € -> 80.39 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 138 % à la référence (42 € -> 100 €), au-delà de 60 %
- **Intel Core i7-3770K** [prix-rejete] : écart de 77 % à la référence (48 € -> 84.94 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 390 % à la référence (28 € -> 137.14 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 149 % à la référence (30 € -> 74.76 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 401 % à la référence (25 € -> 125.33 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 119 % à la référence (25 € -> 54.79 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 81 % à la référence (28 € -> 50.62 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 245 % à la référence (36 € -> 124.11 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **ram:ddr3** [prix-rejete] : écart de 200 % à la référence (1.3 € -> 3.9006 €), au-delà de 60 %
- **Intel Core i3-4150** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i7-7700** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-10900** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-3220** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-9500** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-11900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
