# Rapport de l'agent quotidien — 2026-12-03

**Statut : Terminé avec avertissements**

- Déclencheur : schedule ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/47032144600))
- Début : 2026-12-03 05:01 (Paris) · Fin : 2026-12-03 05:03 (Paris) · Durée : 108 s
- Échéance de travail : 2026-12-03 05:41 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 215 |
| Prix vérifiés (données reçues) | 91 |
| Prix mis à jour | 48 (dont 32 à relire) |
| En attente de confirmation (saut > 15 %) | 0 |
| Données insuffisantes (valeur conservée) | 124 |
| Rejetés (écart aberrant, valeur conservée) | 44 |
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

- 44 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.9387 €/Go, 22 annonces) — écart de 126 % à la référence (1.3 € -> 2.9387 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 5.5094 €/Go, 13 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0339 €/Go, 27 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1572 €/Go, 55 annonces) — appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour (mesuré 0.1343 €/Go, 33 annonces) — appliqué

## À vérifier manuellement

- **Intel Core i7-2600K** [prix-rejete] : écart de 572 % à la référence (18 € -> 120.98 €), au-delà de 60 %
- **RTX 4090** [prix-rejete] : écart de 67 % à la référence (2350 € -> 3930.7 €), au-delà de 60 %
- **RX 7600** [prix-rejete] : écart de 105 % à la référence (230 € -> 470.53 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 39 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 112 % à la référence (1550 € -> 3287.41 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 128 % à la référence (260 € -> 592.17 €), au-delà de 60 %
- **RTX 4070 Ti** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **RTX 3060 Ti** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RTX 3070** [prix-rejete] : écart de 67 % à la référence (260 € -> 435.1 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 69 % à la référence (58 € -> 97.92 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 87 % à la référence (320 € -> 599.56 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 59 % à la référence : relecture humaine conseillée
- **RX 9070 XT** [prix-rejete] : écart de 134 % à la référence (660 € -> 1546.13 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [prix-rejete] : écart de 77 % à la référence (480 € -> 849 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 124 % à la référence (85 € -> 189.98 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 108 % à la référence (175 € -> 363.7 €), au-delà de 60 %
- **RX 6600** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **RTX 2060** [ecart-notable] : appliqué mais écart de 50 % à la référence : relecture humaine conseillée
- **RX 6600 XT** [prix-rejete] : écart de 62 % à la référence (300 € -> 486.1 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 139 % à la référence (1150 € -> 2751.62 €), au-delà de 60 %
- **RTX 2070** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RTX 2070 Super** [prix-rejete] : écart de 75 % à la référence (200 € -> 350.66 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 190 % à la référence (108 € -> 312.86 €), au-delà de 60 %
- **RTX 2080** [ecart-notable] : appliqué mais écart de 49 % à la référence : relecture humaine conseillée
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 113 % à la référence (46 € -> 98.02 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 73 % à la référence (52 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 95 % à la référence (48 € -> 93.7 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 150 % à la référence (45 € -> 112.39 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 75 % à la référence (88 € -> 154.1 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 102 % à la référence (165 € -> 333.1 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 123 % à la référence (300 € -> 668.84 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 59 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [ecart-notable] : appliqué mais écart de 50 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **GTX 1650** [prix-rejete] : écart de 72 % à la référence (115 € -> 197.73 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 167 % à la référence (88 € -> 234.98 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 184 % à la référence (98 € -> 278.08 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 131 % à la référence (122 € -> 282.31 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 138 % à la référence (180 € -> 428.83 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **RX 580** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 105 % à la référence (65 € -> 132.95 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 321 % à la référence (42 € -> 176.71 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 138 % à la référence (42 € -> 100 €), au-delà de 60 %
- **GTX 970** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **Intel Core i7-3770K** [prix-rejete] : écart de 78 % à la référence (48 € -> 85.26 €), au-delà de 60 %
- **Intel Core i7-6700** [prix-rejete] : écart de 123 % à la référence (47 € -> 104.7 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 389 % à la référence (28 € -> 136.8 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 149 % à la référence (30 € -> 74.8 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 230 % à la référence (38 € -> 125.48 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GTX 780** [prix-rejete] : écart de 118 % à la référence (55 € -> 119.78 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 63 % à la référence (25 € -> 40.85 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 81 % à la référence (28 € -> 50.62 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 245 % à la référence (36 € -> 124.19 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 72 % à la référence (27 € -> 46.35 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 87 % à la référence (20 € -> 37.49 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 126 % à la référence (1.3 € -> 2.9387 €), au-delà de 60 %
- **Intel Core i3-4150** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-3220** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i7-7700K** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-10900** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **GTX 1060** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **GTX 260** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-10400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
