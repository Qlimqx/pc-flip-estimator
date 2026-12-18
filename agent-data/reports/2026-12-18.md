# Rapport de l'agent quotidien — 2026-12-18

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/50237664938))
- Début : 2026-12-18 07:09 (Paris) · Fin : 2026-12-18 07:11 (Paris) · Durée : 100 s
- Échéance de travail : 2026-12-18 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 216 |
| Prix vérifiés (données reçues) | 101 |
| Prix mis à jour | 51 (dont 33 à relire) |
| En attente de confirmation (saut > 15 %) | 6 |
| Données insuffisantes (valeur conservée) | 115 |
| Rejetés (écart aberrant, valeur conservée) | 45 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 101 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 432 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 45 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.9644 €/Go, 20 annonces) — écart de 128 % à la référence (1.3 € -> 2.9644 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 4.2047 €/Go, 12 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.037 €/Go, 33 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1572 €/Go, 58 annonces) — appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour-a-verifier (mesuré 0.1493 €/Go, 38 annonces) — appliqué mais écart de 30 % à la référence : relecture humaine conseillée

## À vérifier manuellement

- **AMD Ryzen 9 5900X** [prix-rejete] : écart de 114 % à la référence (280 € -> 599.66 €), au-delà de 60 %
- **RTX 4070 Super** [prix-rejete] : écart de 122 % à la référence (610 € -> 1352.84 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **RTX 4070** [prix-rejete] : écart de 112 % à la référence (430 € -> 912.55 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 126 % à la référence (340 € -> 767.04 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 25 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 154 % à la référence (1250 € -> 3173.43 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 193 % à la référence (260 € -> 761.7 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 69 % à la référence (270 € -> 455.5 €), au-delà de 60 %
- **RTX 3070** [prix-rejete] : écart de 67 % à la référence (260 € -> 435.22 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 122 % à la référence (320 € -> 711.21 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 109 % à la référence (58 € -> 121.07 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 44 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600X** [prix-rejete] : écart de 75 % à la référence (60 € -> 104.7 €), au-delà de 60 %
- **RX 7800 XT** [prix-rejete] : écart de 122 % à la référence (410 € -> 911.38 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 185 % à la référence (660 € -> 1882 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [prix-rejete] : écart de 86 % à la référence (480 € -> 894.1 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 115 % à la référence (85 € -> 182.7 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 119 % à la référence (175 € -> 382.79 €), au-delà de 60 %
- **RX 6600** [prix-rejete] : écart de 63 % à la référence (185 € -> 301.78 €), au-delà de 60 %
- **RTX 2060** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RX 6650 XT** [ecart-notable] : appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 334 % à la référence (1150 € -> 4989.44 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 67 % à la référence (200 € -> 333.1 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 241 % à la référence (108 € -> 368.81 €), au-delà de 60 %
- **RTX 2080** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 25 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 73 % à la référence (52 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 113 % à la référence (46 € -> 98.02 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **Intel Core i5-10600K** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 1660** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **RX 5700 XT** [prix-rejete] : écart de 94 % à la référence (165 € -> 320.8 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 126 % à la référence (300 € -> 677.97 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **GTX 1070** [prix-rejete] : écart de 184 % à la référence (88 € -> 250.3 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 192 % à la référence (68 € -> 198.35 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 212 % à la référence (98 € -> 306.02 €), au-delà de 60 %
- **RX 5600 XT** [ecart-notable] : appliqué mais écart de 26 % à la référence : relecture humaine conseillée
- **GTX 1080** [prix-rejete] : écart de 164 % à la référence (122 € -> 321.49 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 146 % à la référence (180 € -> 442.34 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **RX 580** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 425 % à la référence (42 € -> 220.6 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 198 % à la référence (42 € -> 124.98 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 123 % à la référence (47 € -> 104.7 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 500 % à la référence (28 € -> 167.95 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 211 % à la référence (30 € -> 93.44 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 33 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 423 % à la référence (25 € -> 130.7 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 63 % à la référence (25 € -> 40.85 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 75 % à la référence (28 € -> 49.06 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 261 % à la référence (36 € -> 129.8 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 128 % à la référence (1.3 € -> 2.9644 €), au-delà de 60 %
- **Intel Core i3-4150** [composant-manquant] : 5 annonce(s), 5 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i7-7700K** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-9900** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **GTX 1060** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **RX 9060 XT** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-4170** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-7400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-10400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-4440** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-4790** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
