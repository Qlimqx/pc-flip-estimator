# Rapport de l'agent quotidien — 2026-12-23

**Statut : Terminé avec avertissements**

- Déclencheur : push ([exécution](https://github.com/Qlimqx/pc-flip-estimator/actions/runs/51262900841))
- Début : 2026-12-23 07:09 (Paris) · Fin : 2026-12-23 07:11 (Paris) · Durée : 101 s
- Échéance de travail : 2026-12-23 07:49 (Paris) · Terminé avant 10 h (Paris) : oui

## Bilan

| Indicateur | Valeur |
|---|---|
| Composants du catalogue analysés | 218 |
| Prix vérifiés (données reçues) | 111 |
| Prix mis à jour | 52 (dont 31 à relire) |
| En attente de confirmation (saut > 15 %) | 0 |
| Données insuffisantes (valeur conservée) | 107 |
| Rejetés (écart aberrant, valeur conservée) | 61 |
| Source indisponible | 0 |
| Non traités | 0 |
| Composants ajoutés | 0 |
| Composants manquants détectés mais non ajoutés | 12 |
| Prix absents ou obsolètes (> 45 jours) | 98 |
| Anomalies de cohérence | 0 |

## Sources

- **eBay Browse (FR)** : disponible — 436 requêtes, 0 nouvelle(s) tentative(s), 0 échec(s) ; prix demandés d'occasion et neufs
- **Wikipédia (confirmation d'existence)** : utilisée pour les candidats évalués — API de recherche MediaWiki, extraits contenant le modèle exact

## Avertissements

- 61 prix rejeté(s) comme aberrants (valeur conservée)

## RAM et stockage (€/Go)

- **ram:ddr3** : rejete (mesuré 2.7125 €/Go, 23 annonces) — écart de 109 % à la référence (1.3 € -> 2.7125 €), au-delà de 60 %
- **ram:ddr4** : mis-a-jour (mesuré 4.7675 €/Go, 23 annonces) — appliqué
- **ram:ddr5** : donnees-insuffisantes — moins de 4 annonces valides après filtrage : valeur conservée
- **stockage:hdd** : mis-a-jour (mesuré 0.0364 €/Go, 25 annonces) — appliqué
- **stockage:ssd** : mis-a-jour-a-verifier (mesuré 0.1764 €/Go, 61 annonces) — appliqué mais écart de 53 % à la référence : relecture humaine conseillée
- **stockage:nvme** : rejete (mesuré 0.2069 €/Go, 40 annonces) — écart de 80 % à la référence (0.115 € -> 0.2069 €), au-delà de 60 %

## À vérifier manuellement

- **Intel Core i9-10900K** [prix-rejete] : écart de 128 % à la référence (225 € -> 513.1 €), au-delà de 60 %
- **AMD Ryzen 9 5950X** [prix-rejete] : écart de 60 % à la référence (280 € -> 448.81 €), au-delà de 60 %
- **RTX 2060 Super** [prix-rejete] : écart de 84 % à la référence (175 € -> 322.02 €), au-delà de 60 %
- **AMD Ryzen 7 9800X3D** [prix-rejete] : écart de 124 % à la référence (355 € -> 795.37 €), au-delà de 60 %
- **AMD Ryzen 7 7800X3D** [prix-rejete] : écart de 180 % à la référence (250 € -> 700.78 €), au-delà de 60 %
- **AMD Ryzen 7 5700X** [prix-rejete] : écart de 144 % à la référence (130 € -> 317.22 €), au-delà de 60 %
- **RTX 4060 Ti** [prix-rejete] : écart de 136 % à la référence (340 € -> 802.31 €), au-delà de 60 %
- **RTX 5060 Ti** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **RTX 5080** [prix-rejete] : écart de 210 % à la référence (1250 € -> 3869.37 €), au-delà de 60 %
- **RTX 5090** [ecart-notable] : appliqué mais écart de 46 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 9700X** [prix-rejete] : écart de 134 % à la référence (205 € -> 478.68 €), au-delà de 60 %
- **RTX 3060** [prix-rejete] : écart de 254 % à la référence (260 € -> 919.35 €), au-delà de 60 %
- **AMD Ryzen 7 7700X** [prix-rejete] : écart de 109 % à la référence (180 € -> 375.91 €), au-delà de 60 %
- **AMD Ryzen 7 7700** [prix-rejete] : écart de 103 % à la référence (180 € -> 364.8 €), au-delà de 60 %
- **RTX 3060 Ti** [prix-rejete] : écart de 69 % à la référence (270 € -> 455.5 €), au-delà de 60 %
- **RTX 3070** [ecart-notable] : appliqué mais écart de 52 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 3600** [prix-rejete] : écart de 168 % à la référence (78 € -> 208.7 €), au-delà de 60 %
- **RTX 3070 Ti** [prix-rejete] : écart de 118 % à la référence (320 € -> 698.34 €), au-delà de 60 %
- **RTX 3080** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 7800 XT** [prix-rejete] : écart de 94 % à la référence (510 € -> 989.6 €), au-delà de 60 %
- **RX 9070 XT** [prix-rejete] : écart de 176 % à la référence (660 € -> 1824.25 €), au-delà de 60 %
- **AMD Ryzen 7 3700X** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RTX 3080 Ti** [ecart-notable] : appliqué mais écart de 59 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 3800X** [prix-rejete] : écart de 112 % à la référence (85 € -> 180.1 €), au-delà de 60 %
- **RTX 3050** [prix-rejete] : écart de 114 % à la référence (175 € -> 373.9 €), au-delà de 60 %
- **RX 7600** [prix-rejete] : écart de 72 % à la référence (275 € -> 472.75 €), au-delà de 60 %
- **AMD Ryzen 9 3900X** [prix-rejete] : écart de 130 % à la référence (172 € -> 395.18 €), au-delà de 60 %
- **RTX 2060** [prix-rejete] : écart de 68 % à la référence (155 € -> 260.7 €), au-delà de 60 %
- **RTX 3090** [prix-rejete] : écart de 236 % à la référence (1150 € -> 3863.08 €), au-delà de 60 %
- **RTX 2070 Super** [prix-rejete] : écart de 71 % à la référence (200 € -> 341.55 €), au-delà de 60 %
- **GTX 1660 Super** [ecart-notable] : appliqué mais écart de 60 % à la référence : relecture humaine conseillée
- **GTX 1660 Ti** [prix-rejete] : écart de 227 % à la référence (108 € -> 353.5 €), au-delà de 60 %
- **RX 6900 XT** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **AMD Ryzen 5 2600** [prix-rejete] : écart de 101 % à la référence (46 € -> 92.38 €), au-delà de 60 %
- **AMD Ryzen 5 2600X** [prix-rejete] : écart de 88 % à la référence (48 € -> 90 €), au-delà de 60 %
- **AMD Ryzen 3 3200G** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **AMD Ryzen 7 2700X** [prix-rejete] : écart de 88 % à la référence (58 € -> 109.08 €), au-delà de 60 %
- **Intel Core i5-9400F** [prix-rejete] : écart de 75 % à la référence (45 € -> 78.7 €), au-delà de 60 %
- **Intel Core i7-10700KF** [prix-rejete] : écart de 79 % à la référence (135 € -> 241.15 €), au-delà de 60 %
- **GTX 1660** [prix-rejete] : écart de 155 % à la référence (88 € -> 224.58 €), au-delà de 60 %
- **RX 5700 XT** [prix-rejete] : écart de 102 % à la référence (165 € -> 333.1 €), au-delà de 60 %
- **RTX 2080 Ti** [prix-rejete] : écart de 112 % à la référence (300 € -> 636 €), au-delà de 60 %
- **AMD Ryzen 5 1600** [prix-rejete] : écart de 118 % à la référence (33 € -> 71.85 €), au-delà de 60 %
- **Intel Core i3-10100F** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i9-9900K** [prix-rejete] : écart de 95 % à la référence (250 € -> 487.26 €), au-delà de 60 %
- **GTX 1650** [prix-rejete] : écart de 210 % à la référence (68 € -> 210.59 €), au-delà de 60 %
- **GTX 1070** [prix-rejete] : écart de 216 % à la référence (88 € -> 278.41 €), au-delà de 60 %
- **GTX 1070 Ti** [prix-rejete] : écart de 256 % à la référence (98 € -> 348.57 €), au-delà de 60 %
- **GTX 1080** [prix-rejete] : écart de 148 % à la référence (122 € -> 302.84 €), au-delà de 60 %
- **GTX 1080 Ti** [prix-rejete] : écart de 133 % à la référence (180 € -> 419.3 €), au-delà de 60 %
- **Intel Core i7-8700K** [ecart-notable] : appliqué mais écart de 47 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700K** [ecart-notable] : appliqué mais écart de 38 % à la référence : relecture humaine conseillée
- **Intel Core i5-7500** [ecart-notable] : appliqué mais écart de 51 % à la référence : relecture humaine conseillée
- **Intel Core i5-7600K** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i3-9100F** [ecart-notable] : appliqué mais écart de 31 % à la référence : relecture humaine conseillée
- **Intel Core i3-8100** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 1050 Ti** [ecart-notable] : appliqué mais écart de 48 % à la référence : relecture humaine conseillée
- **RX 580** [prix-rejete] : écart de 69 % à la référence (85 € -> 143.7 €), au-delà de 60 %
- **RX 590** [prix-rejete] : écart de 84 % à la référence (105 € -> 192.85 €), au-delà de 60 %
- **Intel Core i7-4790K** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **RX 480** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **Radeon Vega 56** [prix-rejete] : écart de 259 % à la référence (90 € -> 323.32 €), au-delà de 60 %
- **RX 570** [prix-rejete] : écart de 97 % à la référence (65 € -> 127.75 €), au-delà de 60 %
- **Intel Core i5-4460** [ecart-notable] : appliqué mais écart de 30 % à la référence : relecture humaine conseillée
- **Intel Core i5-4590** [ecart-notable] : appliqué mais écart de 35 % à la référence : relecture humaine conseillée
- **GTX 970** [ecart-notable] : appliqué mais écart de 55 % à la référence : relecture humaine conseillée
- **GTX 980** [prix-rejete] : écart de 414 % à la référence (42 € -> 215.68 €), au-delà de 60 %
- **GTX 980 Ti** [prix-rejete] : écart de 131 % à la référence (105 € -> 242.13 €), au-delà de 60 %
- **GTX 960** [prix-rejete] : écart de 226 % à la référence (42 € -> 136.92 €), au-delà de 60 %
- **RX 550** [prix-rejete] : écart de 518 % à la référence (27 € -> 166.9 €), au-delà de 60 %
- **Intel Core i7-3770K** [ecart-notable] : appliqué mais écart de 54 % à la référence : relecture humaine conseillée
- **Intel Core i7-6700** [prix-rejete] : écart de 102 % à la référence (47 € -> 95.05 €), au-delà de 60 %
- **GTX 750 Ti** [prix-rejete] : écart de 506 % à la référence (28 € -> 169.82 €), au-delà de 60 %
- **GTX 260** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **Intel Core i7-2600K** [prix-rejete] : écart de 212 % à la référence (22 € -> 68.63 €), au-delà de 60 %
- **Intel Core i5-3570K** [prix-rejete] : écart de 145 % à la référence (30 € -> 73.5 €), au-delà de 60 %
- **Intel Core i3-4160** [ecart-notable] : appliqué mais écart de 27 % à la référence : relecture humaine conseillée
- **GTX 760** [prix-rejete] : écart de 451 % à la référence (25 € -> 137.77 €), au-delà de 60 %
- **GT 1030** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **GTX 770** [ecart-notable] : appliqué mais écart de 37 % à la référence : relecture humaine conseillée
- **AMD FX-6300** [ecart-notable] : appliqué mais écart de 29 % à la référence : relecture humaine conseillée
- **GTX 660** [prix-rejete] : écart de 183 % à la référence (25 € -> 70.73 €), au-delà de 60 %
- **GTX 670** [prix-rejete] : écart de 75 % à la référence (28 € -> 49.06 €), au-delà de 60 %
- **GTX 680** [prix-rejete] : écart de 219 % à la référence (36 € -> 114.89 €), au-delà de 60 %
- **R9 270X** [prix-rejete] : écart de 76 % à la référence (27 € -> 47.5 €), au-delà de 60 %
- **R9 280X** [ecart-notable] : appliqué mais écart de 57 % à la référence : relecture humaine conseillée
- **GTX 460** [ecart-notable] : appliqué mais écart de 36 % à la référence : relecture humaine conseillée
- **GTX 560 Ti** [prix-rejete] : écart de 100 % à la référence (20 € -> 40.06 €), au-delà de 60 %
- **GTX 570** [prix-rejete] : écart de 652 % à la référence (18 € -> 135.41 €), au-delà de 60 %
- **Radeon HD 7870** [ecart-notable] : appliqué mais écart de 45 % à la référence : relecture humaine conseillée
- **ram:ddr3** [prix-rejete] : écart de 109 % à la référence (1.3 € -> 2.7125 €), au-delà de 60 %
- **stockage:nvme** [prix-rejete] : écart de 80 % à la référence (0.115 € -> 0.2069 €), au-delà de 60 %
- **GTX 1060** [composant-manquant] : 9 annonce(s), 3 vendeur(s) — variante proche d'un composant déjà au catalogue (« GTX 1060 3Go ») : doublon possible
- **Intel Core i3-4170** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **RX 9060 XT** [composant-manquant] : 5 annonce(s), 4 vendeur(s) — seulement 5 annonce(s) (minimum 6)
- **Intel Core i3-4130** [composant-manquant] : 4 annonce(s), 4 vendeur(s) — seulement 4 annonce(s) (minimum 6)
- **Intel Core i3-3240** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-12900** [composant-manquant] : 4 annonce(s), 2 vendeur(s) — seulement 4 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i3-9100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i3-2100** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i5-6400** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i7-5820K** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)
- **Intel Core i9-10900F** [composant-manquant] : 3 annonce(s), 2 vendeur(s) — seulement 3 annonce(s) (minimum 6) ; seulement 2 vendeur(s) distinct(s) (minimum 3)
- **Intel Core i9-12900KF** [composant-manquant] : 3 annonce(s), 3 vendeur(s) — seulement 3 annonce(s) (minimum 6)

## Limites

- Les prix eBay sont des prix DEMANDÉS (annonces actives), jamais des prix de vente constatés.
- Aucune API de fabricant ou de boutique neuve n'est connectée : le prix neuf est le prix demandé eBay (état « Neuf »), indicatif.
- Cartes mères, alimentations, boîtiers et refroidissements ne sont valorisés que par forfait (secondary.ts) : non vérifiables modèle par modèle.
- Les attributs des composants ajoutés (tier, facilité de revente, décote, socket) sont hérités d'un composant voisin et marqués comme estimés.
