# Rapport de l'agent quotidien — 2026-12-11

**Statut : Terminé avec avertissements**

- Déclencheur : schedule ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/48677914672))
- Début : 2026-12-11 01:02 (Paris) · Fin : 2026-12-11 01:04 (Paris) · Durée : 112 s
- Échéance de travail : 2026-12-11 01:42 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 216 |
| Prix vérifiés (données reçues) | 95 |
| Prix mis à jour | 49 (dont 32 à relire) |
| En attente de confirmation (saut > 15 %) | 0 |
| Données insuffisantes (valeur conservée) | 121 |
| Rejetés (écart aberrant, valeur conservée) | 47 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 98 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 432 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 47 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 3.0981 €/Go, 24 annonces) — écart de 138 % à la référence (1.3 € -> 3.0981 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour-a-verifier (mesuré 4.1172 €/Go, 13 annonces) — appliqué mais écart de 25 % à la référence : relecture humaine conseillée
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0342 €/Go, 30 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1616 €/Go, 56 annonces) — appliqué mais écart de 41 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour (mesuré 0.1416 €/Go, 37 annonces) — appliqué

## À vérifier manuellement

- **GTX 780** [prix-rejete] : écart de 118 % à la référence (55 € -> 119.78 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 155 % à la référence (250 € -> 638.34 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 155 % à la référence (1250 € -> 3183.48 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 138 % à la référence (260 € -> 618.7 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 77 % à la référence (270 € -> 478.64 €), au-delà de 60 %
- **RTX 3070** [prix-rejete] : écart de 79 % à la référence (260 € -> 464.86 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 69 % à la référence (58 € -> 97.92 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 111 % à la référence (320 € -> 675.74 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **RX 9070 XT** [prix-rejete] : écart de 136 % à la référence (660 € -> 1556.38 €), au-delà de 60 %
- **RTX 3080 Ti** [prix-rejete] : écart de 106 % à la référence (480 € -> 990 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 124 % à la référence (85 € -> 189.98 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 64 % à la référence (280 € -> 459.06 €), au-delà de 60 %
- **AMD Ryzen 9 7950X** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RTX 3050** [prix-rejete] : écart de 111 % à la référence (175 € -> 368.8 €), au-delà de 60 %
- **RX 6600** [prix-rejete] : écart de 63 % à la référence (185 € -> 302.3 €), au-delà de 60 %
- **RTX 2060** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RX 6600 XT** [prix-rejete] : écart de 62 % à la référence (300 € -> 486.1 €), au-delà de 60 %
- **RX 6650 XT** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 189 % à la référence (1150 € -> 3325.28 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 71 % à la référence (200 € -> 341.55 €), au-delà de 60 %
- **GTX 1660 Ti** [prix-rejete] : écart de 252 % à la référence (108 € -> 380.45 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **RTX 2080** [prix-rejete] : écart de 79 % à la référence (185 € -> 331.44 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 73 % à la référence (52 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 5 2600** [ecart-notable] : appliqué mais écart de 26 % à la référence : relecture humaine conseillée
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 127 % à la référence (48 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **Intel Core i5-10600K** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 75 % à la référence (88 € -> 154.1 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 120 % à la référence (300 € -> 658.94 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 94 % à la référence (165 € -> 320.8 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 90 % à la référence (33 € -> 62.58 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [ecart-notable] : appliqué mais écart de 50 % à la référence : relecture humaine conseillée
- **GTX 1650** [prix-rejete] : écart de 140 % à la référence (82 € -> 197.19 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 163 % à la référence (88 € -> 231.64 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 176 % à la référence (98 € -> 270.61 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 140 % à la référence (122 € -> 292.48 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 140 % à la référence (180 € -> 431.24 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **RX 580** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 302 % à la référence (42 € -> 168.96 €), au-delà de 60 %
- **RX 560** [prix-rejete] : écart de 101 % à la référence (40 € -> 80.39 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 214 % à la référence (42 € -> 131.79 €), au-delà de 60 %
- **Intel Core i7-3770K** [prix-rejete] : écart de 77 % à la référence (48 € -> 84.94 €), au-delà de 60 %
- **Intel Core i7-6700** [prix-rejete] : écart de 71 % à la référence (47 € -> 80.46 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 383 % à la référence (28 € -> 135.34 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i5-3570K** [prix-rejete] : écart de 146 % à la référence (30 € -> 73.75 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 770** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 388 % à la référence (25 € -> 122.04 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 152 % à la référence (25 € -> 63.12 €), au-delà de 60 %
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 670** [prix-rejete] : écart de 70 % à la référence (28 € -> 47.5 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 291 % à la référence (36 € -> 140.75 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 138 % à la référence (1.3 € -> 3.0981 €), au-delà de 60 %
- **Intel Core i3-4150** [composant-manquant] : 5 annonce(s), 5 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i7-7700** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-10900** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-7700K** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-4770** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-11900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-9900** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-12900** [composant-manquant] : 3 annonce(s), 1 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 1 vendeur(s) distinct(s) (minimum 3)
- **AMD Ryzen 5 7500F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **GTX 1060** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
