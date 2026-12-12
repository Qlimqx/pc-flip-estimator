# Rapport de l'agent quotidien — 2026-12-13

**Statut : Terminé avec avertissements**

- Déclencheur : schedule ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/49037783771))
- Début : 2026-12-13 00:02 (Paris) · Fin : 2026-12-13 00:04 (Paris) · Durée : 104 s
- Échéance de travail : 2026-12-13 00:42 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 216 |
| Prix vérifiés (données reçues) | 93 |
| Prix mis à jour | 51 (dont 35 à relire) |
| En attente de confirmation (saut > 15 %) | 0 |
| Données insuffisantes (valeur conservée) | 123 |
| Rejetés (écart aberrant, valeur conservée) | 43 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 100 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 432 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 43 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.9644 €/Go, 21 annonces) — écart de 128 % à la référence (1.3 € -> 2.9644 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 4.2047 €/Go, 12 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.035 €/Go, 30 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1616 €/Go, 53 annonces) — appliqué mais écart de 41 % à la référence : relecture humaine conseillée
- **stockage:nvme** : mis-a-jour (mesuré 0.1399 €/Go, 40 annonces) — appliqué

## À vérifier manuellement

- **AMD Ryzen 5 3600X** [prix-rejete] : écart de 107 % à la référence (60 € -> 124.46 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 155 % à la référence (1250 € -> 3183.48 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3060** [prix-rejete] : écart de 187 % à la référence (260 € -> 745.55 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 77 % à la référence (270 € -> 478.64 €), au-delà de 60 %
- **RTX 3070** [prix-rejete] : écart de 86 % à la référence (260 € -> 484.12 €), au-delà de 60 %
- **AMD Ryzen 5 3600** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RTX 3070 Ti** [prix-rejete] : écart de 112 % à la référence (320 € -> 678.01 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 56 % à la référence : relecture humaine conseillée
- **RX 9070 XT** [prix-rejete] : écart de 138 % à la référence (660 € -> 1570.98 €), au-delà de 60 %
- **RTX 3080 Ti** [prix-rejete] : écart de 159 % à la référence (480 € -> 1241.69 €), au-delà de 60 %
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 124 % à la référence (85 € -> 189.98 €), au-delà de 60 %
- **AMD Ryzen 9 7950X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **RTX 3050** [prix-rejete] : écart de 123 % à la référence (175 € -> 390.86 €), au-delà de 60 %
- **RX 6600** [prix-rejete] : écart de 64 % à la référence (185 € -> 303.34 €), au-delà de 60 %
- **RTX 2060** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **RX 6600 XT** [prix-rejete] : écart de 62 % à la référence (300 € -> 486.1 €), au-delà de 60 %
- **RX 6650 XT** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RTX 3090** [prix-rejete] : écart de 223 % à la référence (1150 € -> 3718.57 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 71 % à la référence (200 € -> 341.55 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 49 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 254 % à la référence (108 € -> 382.49 €), au-delà de 60 %
- **RTX 2080** [ecart-notable] : appliqué mais écart de 58 % à la référence : relecture humaine conseillée
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 40 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [ecart-notable] : appliqué mais écart de 26 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 73 % à la référence (52 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 127 % à la référence (48 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [ecart-notable] : appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **Intel Core i5-10600K** [ecart-notable] : appliqué mais écart de 32 % à la référence : relecture humaine conseillée
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 75 % à la référence (88 € -> 154.1 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 98 % à la référence (165 € -> 326.95 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 121 % à la référence (300 € -> 662.44 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 90 % à la référence (33 € -> 62.58 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **Intel Core i7-9700K** [ecart-notable] : appliqué mais écart de 50 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [ecart-notable] : appliqué mais écart de 28 % à la référence : relecture humaine conseillée
- **GTX 1650** [prix-rejete] : écart de 191 % à la référence (68 € -> 197.73 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 165 % à la référence (88 € -> 232.85 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 179 % à la référence (98 € -> 273.13 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 140 % à la référence (122 € -> 292.58 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 138 % à la référence (180 € -> 428.26 €), au-delà de 60 %
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **RX 580** [prix-rejete] : écart de 69 % à la référence (85 € -> 143.7 €), au-delà de 60 %
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **RX 570** [prix-rejete] : écart de 100 % à la référence (65 € -> 130 €), au-delà de 60 %
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 34 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 313 % à la référence (42 € -> 173.57 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 207 % à la référence (42 € -> 128.78 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 123 % à la référence (47 € -> 104.7 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 386 % à la référence (28 € -> 136.01 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i5-3570K** [prix-rejete] : écart de 147 % à la référence (30 € -> 74.13 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 33 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 393 % à la référence (25 € -> 123.26 €), au-delà de 60 %
- **GTX 770** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **GTX 780** [prix-rejete] : écart de 118 % à la référence (55 € -> 119.78 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 119 % à la référence (25 € -> 54.79 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 75 % à la référence (28 € -> 49.06 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 241 % à la référence (36 € -> 122.91 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 94 % à la référence (20 € -> 38.7 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 128 % à la référence (1.3 € -> 2.9644 €), au-delà de 60 %
- **Intel Core i3-4150** [composant-manquant] : 5 annonce(s), 5 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 4 annonce(s), 3 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i9-10900** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **GTX 1060** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-4170** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-7700K** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-4770** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-12900** [composant-manquant] : 3 annonce(s), 1 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 1 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-11900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-9900** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
