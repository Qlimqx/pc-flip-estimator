# Rapport de l'agent quotidien — 2026-12-05

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/47487003150))
- Début : 2026-12-05 07:04 (Paris) · Fin : 2026-12-05 07:06 (Paris) · Durée : 105 s
- Échéance de travail : 2026-12-05 07:44 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 215 |
| Prix vérifiés (données reçues) | 87 |
| Prix mis à jour | 45 (dont 32 à relire) |
| En attente de confirmation (saut > 15 %) | 0 |
| Données insuffisantes (valeur conservée) | 128 |
| Rejetés (écart aberrant, valeur conservée) | 43 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 88 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 430 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 43 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 4.1444 €/Go, 24 annonces) — écart de 219 % à la référence (1.3 € -> 4.1444 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 5.5094 €/Go, 15 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0403 €/Go, 30 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1572 €/Go, 55 annonces) — appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour (mesuré 0.1304 €/Go, 36 annonces) — appliqué

## À vérifier manuellement

- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **GTX 780** [prix-rejete] : écart de 118 % à la référence (55 € -> 119.78 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 241 % à la référence (36 € -> 122.69 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 105 % à la référence (1550 € -> 3173.43 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 138 % à la référence (260 € -> 618.7 €), au-delà de 60 %
- **RTX 4070 Ti** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **RTX 3060 Ti** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3070** [prix-rejete] : écart de 73 % à la référence (260 € -> 450.4 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 69 % à la référence (58 € -> 97.92 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 109 % à la référence (320 € -> 669.7 €), au-delà de 60 %
- **RTX 3080** [prix-rejete] : écart de 62 % à la référence (430 € -> 695.2 €), au-delà de 60 %
- **AMD Ryzen 5 3600X** [prix-rejete] : écart de 107 % à la référence (60 € -> 124.46 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 137 % à la référence (660 € -> 1565.55 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [prix-rejete] : écart de 96 % à la référence (480 € -> 942.05 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 124 % à la référence (85 € -> 189.98 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 111 % à la référence (175 € -> 368.8 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **RTX 2060** [prix-rejete] : écart de 61 % à la référence (155 € -> 250.3 €), au-delà de 60 %
- **RX 6600 XT** [prix-rejete] : écart de 69 % à la référence (300 € -> 506.5 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 155 % à la référence (1150 € -> 2935.2 €), au-delà de 60 %
- **RTX 2070** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RTX 2070 Super** [prix-rejete] : écart de 77 % à la référence (200 € -> 353.5 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 44 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 205 % à la référence (108 € -> 329.93 €), au-delà de 60 %
- **RTX 2080** [ecart-notable] : appliqué mais écart de 49 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 113 % à la référence (46 € -> 98.02 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 73 % à la référence (52 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 95 % à la référence (48 € -> 93.7 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 150 % à la référence (45 € -> 112.39 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 98 % à la référence (165 € -> 326.95 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 60 % à la référence (88 € -> 141.1 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 120 % à la référence (300 € -> 661.36 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 59 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [ecart-notable] : appliqué mais écart de 50 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **GTX 1650** [prix-rejete] : écart de 135 % à la référence (82 € -> 192.47 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 165 % à la référence (88 € -> 233.36 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 178 % à la référence (98 € -> 272.3 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 140 % à la référence (122 € -> 292.58 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 137 % à la référence (180 € -> 426.1 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RX 580** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 49 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 312 % à la référence (42 € -> 173.03 €), au-delà de 60 %
- **GTX 960** [ecart-notable] : appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **Intel Core i7-3770K** [prix-rejete] : écart de 62 % à la référence (48 € -> 77.66 €), au-delà de 60 %
- **Intel Core i7-6700** [prix-rejete] : écart de 97 % à la référence (47 € -> 92.58 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 378 % à la référence (28 € -> 133.96 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 147 % à la référence (30 € -> 74.01 €), au-delà de 60 %
- **GTX 760** [prix-rejete] : écart de 391 % à la référence (25 € -> 122.87 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 770** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 63 % à la référence (25 € -> 40.85 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 81 % à la référence (28 € -> 50.62 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 72 % à la référence (27 € -> 46.35 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 219 % à la référence (1.3 € -> 4.1444 €), au-delà de 60 %
- **Intel Core i3-4150** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-3220** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-10900** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **GTX 1060** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **GTX 260** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-7700K** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-3820** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
