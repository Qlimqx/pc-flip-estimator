import type { GpuPricing } from '../types'
import gpuOverrides from './priceOverrides/gpuOverrides.json'
import addedGpus from './agent/addedGpus.json'

// Prix recalibrés le 2026-08-24 sur la base de recherches réelles (annonces
// LeBonCoin) sur plusieurs modèles repères : GTX 1650 (~50-100€), GTX 1060
// 6Go (~60-100€ hors valeurs aberrantes), RTX 3060 (~150-350€, ~190-200€ en
// médiane), RTX 4060 (~250-300€), RTX 4060 Ti (~300-420€), RTX 4070
// (~420-600€), RX 6600 (~160-220€), RX 7800 XT (~350-500€), RTX 5070 Ti
// (~890-900€, encore proche du neuf vu sa sortie récente), RTX 4090
// (~1800-2400€). Les modèles intermédiaires non vérifiés individuellement
// sont positionnés par interpolation relative (génération + tier de perf)
// entre ces repères — à ajuster via le mode manuel si un modèle précis
// s'écarte du marché réel. Le coefficient faciliteRevente reflète la
// demande réelle observée (ex : RTX 4060 très recherchée malgré son
// ancienneté relative, GTX ancienne génération de plus en plus difficile à
// écouler).
//
// BASE_GPUS est la donnée de référence écrite/vérifiée à la main.
// priceOverrides/gpuOverrides.json est généré automatiquement chaque nuit
// par scripts/update-prices.mjs (API eBay Browse) et vient rafraîchir
// min/moyen/max/dateMaj sans toucher au reste de la fiche. GPUS est ce qui
// est réellement utilisé par l'appli.
const BASE_GPUS: GpuPricing[] = [
  // --- Fermi / Kepler / GCN1-2 (2010-2014), valeur résiduelle très faible ---
  {
    id: 'gtx-460',
    nom: 'GTX 460',
    marque: 'NVIDIA',
    vramGo: 1,
    // Recalibré le 2026-11-05 : base figée depuis le 08-25, légèrement sous
    // le marché actuel -- eBay US occasion ~15-30$ et fourchette de forums
    // FR (20-60€, avec consensus plutôt 20-40€ pour une carte sans défaut)
    // convergent au-dessus de l'ancien moyen (12€). Pas d'annonce LeBonCoin
    // FR datée exploitable trouvée ce jour -- ajustement prudent et modéré,
    // nettement sous la valeur eBay rejetée par le pipeline (29.82€, prix
    // demandé probablement tiré par les frais de port sur un article aussi
    // bon marché).
    //
    // Vérifié le 2026-11-16 (agent IA quotidien) : le consensus 20-40€ déjà
    // identifié le 11-05 est confirmé par 2 sources indépendantes --
    // resaleprices.com (moyenne US ~24$/~22€, fourchette "fair" 20-30$/
    // ~18-28€, 39 annonces) et plusieurs ventes eBay individuelles (16-35$/
    // ~15-33€, ex. EVGA 1Go testée, Gigabyte GV-N4600C-1GI, PNY 1Go) --
    // l'ajustement prudent du 11-05 (moyen 15€) était resté sous ce
    // consensus ; moyen relevé à 20€, toujours nettement sous la valeur
    // eBay rejetée par le pipeline (29.82€).
    min: 12,
    moyen: 20,
    max: 28,
    dateMaj: '2026-11-16',
    faciliteRevente: 0.15,
    decoteAnciennete: 0.65,
    tier: 1,
  },
  {
    id: 'gtx-560-ti',
    nom: 'GTX 560 Ti',
    marque: 'NVIDIA',
    vramGo: 1,
    // Corrigé le 2026-11-11 : base figée depuis le 08-25, sous le marché.
    // 3 sources convergentes (carte discontinuée) : resaleprices.com moyenne
    // ~23€ (32 annonces, 19-28$), Vinted 25€ "très bon état", eBay.de EVGA
    // 1Go GDDR5 ~23€.
    min: 14,
    moyen: 20,
    max: 27,
    dateMaj: '2026-11-11',
    faciliteRevente: 0.15,
    decoteAnciennete: 0.65,
    tier: 1,
  },
  {
    id: 'hd-6870',
    nom: 'Radeon HD 6870',
    marque: 'AMD',
    vramGo: 1,
    min: 15,
    moyen: 20,
    max: 25,
    dateMaj: '2026-10-23',
    faciliteRevente: 0.12,
    decoteAnciennete: 0.6,
    tier: 1,
  },
  {
    id: 'gtx-570',
    nom: 'GTX 570',
    marque: 'NVIDIA',
    vramGo: 1.25,
    min: 12,
    moyen: 18,
    max: 24,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.15,
    decoteAnciennete: 0.65,
    tier: 1,
  },
  {
    id: 'gtx-580',
    nom: 'GTX 580',
    marque: 'NVIDIA',
    vramGo: 1.5,
    min: 15,
    moyen: 22,
    max: 30,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.15,
    decoteAnciennete: 0.65,
    tier: 1,
  },
  {
    id: 'hd-7850',
    nom: 'Radeon HD 7850',
    marque: 'AMD',
    vramGo: 2,
    min: 12,
    moyen: 18,
    max: 25,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.15,
    decoteAnciennete: 0.65,
    tier: 1,
  },
  {
    id: 'hd-7870',
    nom: 'Radeon HD 7870',
    marque: 'AMD',
    vramGo: 2,
    // Corrigé le 2026-11-11 : base figée depuis le 08-25, sous le marché.
    // resaleprices.com moyenne ~31€ (36 annonces, 27-38$) + une vente
    // conclue réelle eBay.de (carte 2Go) à 35€.
    min: 18,
    moyen: 27,
    max: 36,
    dateMaj: '2026-11-11',
    faciliteRevente: 0.15,
    decoteAnciennete: 0.66,
    tier: 1,
  },
  {
    id: 'gtx-660',
    nom: 'GTX 660',
    marque: 'NVIDIA',
    vramGo: 2,
    // Corrigé le 2026-11-04 : 3 annonces LeBonCoin indépendantes pour la
    // carte seule (22€, 30€ Asus, 40€, hors outlier MSI Twin Frozr à 75€) --
    // médiane ~30€, nettement au-dessus de l'ancien moyen (19€).
    min: 15,
    moyen: 25,
    max: 38,
    dateMaj: '2026-11-04',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.68,
    tier: 1,
  },
  {
    id: 'hd-7950',
    nom: 'Radeon HD 7950',
    marque: 'AMD',
    vramGo: 3,
    min: 18,
    moyen: 25,
    max: 33,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.16,
    decoteAnciennete: 0.66,
    tier: 1,
  },
  {
    id: 'gtx-670',
    nom: 'GTX 670',
    marque: 'NVIDIA',
    vramGo: 2,
    // Corrigé le 2026-11-09 : annonces LeBonCoin (ZOTAC 4Go 45€, Asus
    // 20-33€) au-dessus de l'ancien moyen (22€).
    min: 18,
    moyen: 28,
    max: 42,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.68,
    tier: 1,
  },
  {
    id: 'hd-7970',
    nom: 'Radeon HD 7970',
    marque: 'AMD',
    vramGo: 3,
    min: 20,
    moyen: 28,
    max: 37,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.16,
    decoteAnciennete: 0.66,
    tier: 1,
  },
  {
    id: 'gtx-680',
    nom: 'GTX 680',
    marque: 'NVIDIA',
    vramGo: 2,
    min: 22,
    moyen: 36,
    max: 50,
    dateMaj: '2026-10-14',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.68,
    tier: 1,
  },
  {
    id: 'r9-270x',
    nom: 'R9 270X',
    marque: 'AMD',
    vramGo: 2,
    // Corrigé le 2026-11-11 : base figée depuis le 08-25, légèrement sous
    // le marché. LeBonCoin ask 25€, ventes eBay (XFX 2Go ~28€, Sapphire
    // 2Go ~33€) convergent au-dessus de l'ancien moyen (23€).
    min: 18,
    moyen: 27,
    max: 35,
    dateMaj: '2026-11-11',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.68,
    tier: 1,
  },
  {
    id: 'gtx-760',
    nom: 'GTX 760',
    marque: 'NVIDIA',
    vramGo: 2,
    // Corrigé le 2026-12-04 (vérification quotidienne IA) : le cluster du
    // 11-04 (35/35/40/49€) s'avère non représentatif du marché actuel. 2
    // sources indépendantes convergent vers une valeur nettement plus basse :
    // resaleprices.com (moyenne $28, fourchette "fair" $22-31 sur 56
    // annonces, marché en baisse de 16,5% sur 30j, converti ~20-29€) et une
    // recherche LeBonCoin fraîche (15€, 15€, 25€, hors un outlier 4Go à
    // 60€) -- médiane réelle ~20-25€.
    min: 16,
    moyen: 25,
    max: 35,
    dateMaj: '2026-12-04',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'r9-280x',
    nom: 'R9 280X',
    marque: 'AMD',
    vramGo: 3,
    // Corrigé le 2026-11-25 (vérification quotidienne IA) : base figée
    // depuis le 08-25, jamais réévaluée. 2 sources convergentes au-dessus
    // de l'ancien moyen (28€) : vente eBay.de conclue (Sapphire Vapor-X
    // Tri-X) ~45€, enchère terminée osta.ee (Sapphire Vapor-X) ~50€ --
    // restaure un écart de tiering cohérent avec le R9 270X voisin (27€,
    // corrigé le 11-11), que l'ancienne base avait presque effacé.
    min: 24,
    moyen: 35,
    max: 48,
    dateMaj: '2026-11-25',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.68,
    tier: 1,
  },
  {
    id: 'gtx-770',
    nom: 'GTX 770',
    marque: 'NVIDIA',
    vramGo: 2,
    min: 20,
    moyen: 27,
    max: 35,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'r9-290',
    nom: 'R9 290',
    marque: 'AMD',
    vramGo: 4,
    min: 22,
    moyen: 30,
    max: 40,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'r9-290x',
    nom: 'R9 290X',
    marque: 'AMD',
    vramGo: 4,
    min: 26,
    moyen: 35,
    max: 45,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'gtx-780',
    nom: 'GTX 780',
    marque: 'NVIDIA',
    vramGo: 3,
    // Corrigé le 2026-10-21 : 2 annonces LeBonCoin indépendantes pour la
    // carte seule (hors variante Ti/3Go confondue) à 40€ et 63€, nettement
    // au-dessus de l'ancien moyen (33€) -- pas de prix neuf (discontinuée).
    //
    // Corrigé le 2026-11-06 : 3 annonces LeBonCoin indépendantes (ASUS
    // DirectCU II OC ~40€, ZOTAC ~40€, PNY OC 3Go 80€) convergent au-dessus
    // du moyen précédent (42€, +31%).
    min: 35,
    moyen: 55,
    max: 80,
    dateMaj: '2026-11-06',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'gtx-780-ti',
    nom: 'GTX 780 Ti',
    marque: 'NVIDIA',
    vramGo: 3,
    min: 30,
    moyen: 38,
    max: 48,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'r9-fury',
    nom: 'R9 Fury',
    marque: 'AMD',
    vramGo: 4,
    min: 35,
    moyen: 46,
    max: 58,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.22,
    decoteAnciennete: 0.72,
    tier: 1,
  },
  {
    id: 'r9-fury-x',
    nom: 'R9 Fury X',
    marque: 'AMD',
    vramGo: 4,
    min: 42,
    moyen: 55,
    max: 68,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.22,
    decoteAnciennete: 0.72,
    tier: 1,
  },

  // --- Maxwell (2014-2015) ---
  {
    id: 'gtx-950',
    nom: 'GTX 950',
    marque: 'NVIDIA',
    vramGo: 2,
    // Corrigé le 2026-11-09 : 4 annonces LeBonCoin indépendantes pour la
    // carte seule (35€, 50€ "bon état", 70€ Asus STRIX "très bon état",
    // 85€ MSI) -- médiane ~60€, nettement au-dessus de l'ancien moyen (28€).
    min: 30,
    moyen: 50,
    max: 75,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.25,
    decoteAnciennete: 0.72,
    tier: 1,
  },
  {
    id: 'gtx-970',
    nom: 'GTX 970',
    marque: 'NVIDIA',
    vramGo: 4,
    // Corrigé le 2026-11-04 : 2 annonces LeBonCoin indépendantes pour la
    // carte seule à 50€ et 70€ (Zotac), au-dessus de l'ancien moyen (42€).
    min: 35,
    moyen: 55,
    max: 80,
    dateMaj: '2026-11-04',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.75,
    tier: 1,
  },
  {
    id: 'gtx-980',
    nom: 'GTX 980',
    marque: 'NVIDIA',
    vramGo: 4,
    // Corrigé le 2026-11-20 (vérification quotidienne IA) : jamais réévaluée
    // individuellement depuis la création de la base (08-25). 4 sources
    // convergentes carte seule : LeBonCoin (MSI Gaming 4G "très bon état"
    // 38€) + 3 ventes eBay.de conclues (EVGA SC 45€, ASUS Strix 36,86€,
    // Founders Edition 42,63€) -- toutes sous l'ancien moyen (-24%).
    min: 30,
    moyen: 42,
    max: 58,
    dateMaj: '2026-11-20',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.75,
    tier: 1,
  },
  {
    id: 'gtx-980-ti',
    nom: 'GTX 980 Ti',
    marque: 'NVIDIA',
    vramGo: 6,
    min: 75,
    moyen: 105,
    max: 150,
    dateMaj: '2026-10-23',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.75,
    tier: 1,
  },

  // --- Polaris / Vega (2016-2017) : compléments à RX 570/580/590 déjà présents ---
  {
    id: 'rx-460',
    nom: 'RX 460',
    marque: 'AMD',
    vramGo: 4,
    min: 22,
    moyen: 30,
    max: 39,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.78,
    tier: 1,
  },
  {
    id: 'rx-470',
    nom: 'RX 470',
    marque: 'AMD',
    vramGo: 4,
    min: 28,
    moyen: 37,
    max: 47,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.32,
    decoteAnciennete: 0.78,
    tier: 1,
  },
  {
    id: 'rx-480',
    nom: 'RX 480',
    marque: 'AMD',
    vramGo: 8,
    // Corrigé le 2026-10-21 : 8 annonces LeBonCoin indépendantes pour la
    // variante 8Go (79/110/120/120/180/180/250/275€), médiane des prix
    // demandés ~150€ -- vente réelle estimée ~100-130€ une fois la marge
    // de négociation habituelle retirée, nettement au-dessus de l'ancien
    // moyen (70€).
    min: 75,
    moyen: 115,
    max: 160,
    dateMaj: '2026-10-21',
    faciliteRevente: 0.35,
    decoteAnciennete: 0.8,
    tier: 1,
  },
  {
    id: 'rx-550',
    nom: 'RX 550',
    marque: 'AMD',
    vramGo: 4,
    min: 20,
    moyen: 27,
    max: 35,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.28,
    decoteAnciennete: 0.78,
    tier: 1,
  },
  {
    id: 'rx-560',
    nom: 'RX 560',
    marque: 'AMD',
    vramGo: 4,
    // Corrigé le 2026-11-19 (vérification quotidienne IA) : base figée depuis
    // le 08-25, légèrement sous le marché. resaleprices.com (agrégateur eBay,
    // moyenne ~46€ sur 75 annonces) + LeBonCoin (annonce carte seule 50€) +
    // eBay.de (Gigabyte 70€, ASRock ~56€, ASUS Strix ~70€) convergent ~15-25%
    // au-dessus de l'ancien moyen (33€) -- correction modérée, nettement sous
    // la valeur eBay rejetée par le pipeline (82.99€, jugée trop extrême/
    // probable variante premium ou scalper).
    min: 30,
    moyen: 40,
    max: 55,
    dateMaj: '2026-11-19',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.78,
    tier: 1,
  },
  {
    id: 'vega-56',
    nom: 'Radeon Vega 56',
    marque: 'AMD',
    vramGo: 8,
    // Corrigé le 2026-12-22 (vérification quotidienne IA) : base figée depuis
    // le 08-25, restée sous le marché. 4 sources indépendantes convergentes
    // pour la carte seule en bon/très bon état : LeBonCoin ~80€ et ~99€
    // (Bayonne), Vinted (MSI Air Boost 8G OC, "très bon état") 99€, eBay.de
    // ~90€ et ~78€, consensus forum Cowcotland "entre 80 et 100€" (MSI Air
    // Boost). Une annonce LeBonCoin à 275€ écartée (outlier/possible bundle).
    min: 70,
    moyen: 90,
    max: 125,
    dateMaj: '2026-12-22',
    faciliteRevente: 0.35,
    decoteAnciennete: 0.82,
    tier: 2,
  },
  {
    id: 'vega-64',
    nom: 'Radeon Vega 64',
    marque: 'AMD',
    vramGo: 8,
    min: 62,
    moyen: 80,
    max: 98,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.35,
    decoteAnciennete: 0.82,
    tier: 2,
  },
  {
    id: 'gtx-1630',
    nom: 'GTX 1630',
    marque: 'NVIDIA',
    vramGo: 4,
    min: 28,
    moyen: 36,
    max: 45,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.35,
    decoteAnciennete: 0.85,
    tier: 1,
  },

  // --- Très ancienne génération, forte décote ---
  {
    id: 'gt-1030',
    nom: 'GT 1030',
    marque: 'NVIDIA',
    vramGo: 2,
    // Corrigé le 2026-10-21 : toujours vendue neuve (~95-130€, comparateur-
    // gamer.fr + Amazon.fr) -- l'ancien moyen (38€) tombait sous 40% du
    // neuf, ratio anormalement bas pour une occasion. Sanity-check
    // neufx0,7 ~66-91€ ; annonce LeBonCoin directe à 115€, eBay UK ~45€ --
    // repositionné au milieu de cette fourchette.
    min: 45,
    moyen: 60,
    max: 80,
    dateMaj: '2026-10-21',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'gtx-750-ti',
    nom: 'GTX 750 Ti',
    marque: 'NVIDIA',
    vramGo: 2,
    // Recalibré le 2026-11-05 : base figée depuis le 08-24. 2 annonces
    // LeBonCoin indépendantes relevées ce jour (Gigabyte 35€ très bon état,
    // modèle OC générique 30€) au-dessus de l'ancien moyen (22€) --
    // nettement sous la valeur eBay rejetée par le pipeline (121.68€, hors
    // marché).
    min: 18,
    moyen: 28,
    max: 38,
    dateMaj: '2026-11-05',
    faciliteRevente: 0.25,
    decoteAnciennete: 0.75,
    tier: 1,
  },
  {
    id: 'gtx-960',
    nom: 'GTX 960',
    marque: 'NVIDIA',
    vramGo: 4,
    // Corrigé le 2026-10-21 : 6 annonces LeBonCoin indépendantes (2Go/4Go)
    // à 30/35/40/47/50/60€, médiane ~43€, nettement au-dessus de l'ancien
    // moyen (30€).
    min: 28,
    moyen: 42,
    max: 55,
    dateMaj: '2026-10-21',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.78,
    tier: 1,
  },
  {
    id: 'gtx-1050-ti',
    nom: 'GTX 1050 Ti',
    marque: 'NVIDIA',
    vramGo: 4,
    // Corrigé le 2026-10-21 : 3 annonces LeBonCoin pour la carte seule
    // (dont MSI Gaming X) à 60/70/90€, médiane ~70€, au-dessus de l'ancien
    // moyen (55€).
    //
    // Corrigé le 2026-11-06 : LeBonCoin (MSI Gaming X 4Go) 90€, Rakuten
    // occasion (MSI 4Go) 110€ -- 2 sources indépendantes au-dessus du
    // moyen précédent (70€, +21%). Ratio neuf×0,7 (~170€ neuf résiduel
    // rare) ≈ 119€, cohérent avec le haut de la nouvelle fourchette.
    min: 55,
    moyen: 85,
    max: 110,
    dateMaj: '2026-11-06',
    faciliteRevente: 0.4,
    decoteAnciennete: 0.82,
    tier: 1,
  },
  {
    id: 'rx-570',
    nom: 'RX 570',
    marque: 'AMD',
    vramGo: 4,
    // Corrigé le 2026-11-20 (vérification quotidienne IA) : 5+ annonces
    // LeBonCoin carte seule 8Go (50€, 69€, 70€, 70€, 80€) + Vinted (ASUS
    // ROG Strix, 65€) -- médiane réelle ~70€, nettement au-dessus de
    // l'ancien moyen (55€, +27%). Pas de prix neuf fiable (carte
    // discontinuée).
    min: 45,
    moyen: 65,
    max: 85,
    dateMaj: '2026-11-20',
    faciliteRevente: 0.35,
    decoteAnciennete: 0.8,
    tier: 1,
  },
  {
    id: 'rx-580',
    nom: 'RX 580',
    marque: 'AMD',
    vramGo: 8,
    // Recalibré le 2026-11-05 : 3 annonces LeBonCoin indépendantes de RX 580
    // 8Go (ASUS 80€, MSI ARMOR OC 85€, générique 100€) toutes au-dessus de
    // l'ancien max (92€) -- base relevée en conséquence, nettement sous la
    // valeur eBay rejetée par le pipeline (128.1€).
    min: 65,
    moyen: 85,
    max: 105,
    dateMaj: '2026-11-05',
    faciliteRevente: 0.4,
    decoteAnciennete: 0.82,
    tier: 1,
  },
  {
    id: 'rx-590',
    nom: 'RX 590',
    marque: 'AMD',
    vramGo: 8,
    // Corrigé le 2026-11-06 : 3 annonces LeBonCoin indépendantes (Sapphire
    // Nitro "état neuf" 90€, Gigabyte 8Go 110€, XFX 150€) convergent
    // au-dessus de l'ancien moyen (85€, +24%).
    min: 80,
    moyen: 105,
    max: 150,
    dateMaj: '2026-11-06',
    faciliteRevente: 0.4,
    decoteAnciennete: 0.83,
    tier: 1,
  },

  // --- Milieu de gamme DDR4 (Pascal / RDNA1 / Turing) ---
  {
    id: 'gtx-1060-3gb',
    nom: 'GTX 1060 3Go',
    marque: 'NVIDIA',
    vramGo: 3,
    min: 45,
    moyen: 58,
    max: 70,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.45,
    decoteAnciennete: 0.85,
    tier: 1,
  },
  {
    id: 'gtx-1060-6gb',
    nom: 'GTX 1060 6Go',
    marque: 'NVIDIA',
    vramGo: 6,
    min: 65,
    moyen: 85,
    max: 105,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.87,
    tier: 2,
  },
  {
    id: 'gtx-1650',
    nom: 'GTX 1650',
    marque: 'NVIDIA',
    vramGo: 4,
    // Corrigé le 2026-12-04 (vérification quotidienne IA) : la recalibration
    // du 11-09 s'appuyait sur seulement 2 annonces LeBonCoin hautes (135€,
    // 110€) qui se sont révélées non représentatives. 3 sources indépendantes
    // convergent nettement en dessous : resaleprices.com (moyenne $85,
    // fourchette "fair" $73-87 sur 174 annonces), jawa.gg (moyenne $73) et
    // bestvaluegpu.com (~$60 sur eBay US) -- converti (~x0,92) et ajusté pour
    // le marché FR, la moyenne réelle se situe ~78-85€, pas 115€.
    //
    // Corrigé le 2026-12-12 (vérification quotidienne IA) : 2 sources
    // indépendantes isolant le modèle exact (hors Super, hors ASUS TUF premium
    // à 135€) convergent sous l'ancien moyen -- Vinted (Palit StormX 4Go,
    // 65-69€) et eBay.de (modèle reconditionné 60€, Twin X2 OC vendue 79€) --
    // médiane réelle ~65-79€, pas 82€.
    min: 50,
    moyen: 68,
    max: 90,
    dateMaj: '2026-12-12',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.85,
    tier: 1,
  },
  {
    id: 'gtx-1650-super',
    nom: 'GTX 1650 Super',
    marque: 'NVIDIA',
    vramGo: 4,
    min: 65,
    moyen: 82,
    max: 98,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.86,
    tier: 2,
  },
  {
    id: 'rx-5500-xt',
    nom: 'RX 5500 XT',
    marque: 'AMD',
    vramGo: 8,
    // Recalibré le 2026-11-12 : 3 sources convergentes au-dessus de l'ancien
    // moyen (85€) -- LeBonCoin (ASRock Challenger D 8Go OC 115€, Gigabyte OC
    // 8Go 200€), resaleprices.com (moyenne 111$/~103€ sur 74 annonces),
    // bestvaluegpu.com (occasion eBay zone EU ~118,71€).
    min: 90,
    moyen: 125,
    max: 180,
    dateMaj: '2026-11-12',
    faciliteRevente: 0.45,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'gtx-1070',
    nom: 'GTX 1070',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-11-15 : base figée depuis le 08-24, légèrement
    // surestimée. 4 sources convergentes (resaleprices.com moyenne $88 sur
    // 286 annonces, gpudojo.com dès $72, bestvaluegpu.com ~$69, plusieurs
    // ventes eBay $79-100) situent le marché réel sous l'ancien moyen (100€).
    min: 75,
    moyen: 88,
    max: 105,
    dateMaj: '2026-11-15',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'gtx-1070-ti',
    nom: 'GTX 1070 Ti',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-11-15 : base figée depuis le 08-24, légèrement
    // surestimée. resaleprices.com (moyenne $96, 82 annonces) + gpudojo.com
    // (eBay $99,99, relevé 21/10) + eBay.de (£100 ~114€) convergent sous
    // l'ancien moyen (115€). Cohérence relative préservée : 1070 (88) <
    // 1070 Ti (98) < 1080 (140).
    min: 85,
    moyen: 98,
    max: 118,
    dateMaj: '2026-11-15',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'gtx-1660',
    nom: 'GTX 1660',
    marque: 'NVIDIA',
    vramGo: 6,
    min: 70,
    moyen: 88,
    max: 105,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'gtx-1660-super',
    nom: 'GTX 1660 Super',
    marque: 'NVIDIA',
    vramGo: 6,
    // Recalibré le 2026-11-09 : cluster eBay.fr/de pour la carte seule
    // (MSI Ventus XS OC 95-220€, médiane ~140€) au-dessus de l'ancien
    // moyen (102€, figé depuis le 08-24).
    min: 110,
    moyen: 140,
    max: 180,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.6,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'gtx-1660-ti',
    nom: 'GTX 1660 Ti',
    marque: 'NVIDIA',
    vramGo: 6,
    min: 88,
    moyen: 108,
    max: 128,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.58,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'rx-5600-xt',
    nom: 'RX 5600 XT',
    marque: 'AMD',
    vramGo: 6,
    // Recalibré le 2026-11-12 : 3 sources indépendantes redescendent sous le
    // calibrage du 11-03 -- racingtech.fr (27 annonces LeBonCoin, médiane
    // 110€), bestvaluegpu.com (occasion eBay zone EU ~144€), LeBonCoin/
    // eBay.de (cluster 6Go 100-200€, les annonces "8Go" étant des erreurs
    // d'étiquetage, cette carte n'existant qu'en 6Go).
    min: 95,
    moyen: 130,
    max: 190,
    dateMaj: '2026-11-12',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'rx-5700',
    nom: 'RX 5700',
    marque: 'AMD',
    vramGo: 8,
    min: 120,
    moyen: 145,
    max: 175,
    dateMaj: '2026-10-14',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'rx-5700-xt',
    nom: 'RX 5700 XT',
    marque: 'AMD',
    vramGo: 8,
    min: 115,
    moyen: 165,
    max: 225,
    dateMaj: '2026-10-12',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 3,
  },
  {
    id: 'gtx-1080',
    nom: 'GTX 1080',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-11-17 (vérification quotidienne IA) : base jamais
    // réévaluée depuis sa création (08-24). 2 sources convergentes :
    // eBay.de (carte EVGA Gaming ACX 3.0, occasion, vendue 134,90€) et
    // LeBonCoin (MSI GTX 1080 8Go, annonce à 100€). Moyenne ~117€, sous
    // l'ancien moyen (140€). Rejette le signal du pipeline eBay (262€,
    // +88%) non corroboré par ces relevés directs.
    min: 95,
    moyen: 122,
    max: 150,
    dateMaj: '2026-11-17',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 3,
  },
  {
    id: 'gtx-1080-ti',
    nom: 'GTX 1080 Ti',
    marque: 'NVIDIA',
    vramGo: 11,
    // Recorrigé le 2026-11-14 : le calibrage du 11-09 s'appuyait sur un
    // échantillon de 3 annonces dont un outlier haut (259€) qui a trop
    // tiré la moyenne. Revérifié sur un échantillon bien plus large :
    // resaleprices.com (220 annonces, moyenne ~158€/172$, fourchette
    // 151-179$) + GPUDojo (159-225$) + VideoCardPrices (bas ~120$) +
    // vente eBay.de réelle conclue à 180€ -- toutes sources convergent
    // vers ~140-220€, nettement sous 190/240/300.
    min: 140,
    moyen: 180,
    max: 220,
    dateMaj: '2026-11-14',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 3,
  },

  // --- Turing (RTX 20) ---
  {
    id: 'rtx-2060',
    nom: 'RTX 2060',
    marque: 'NVIDIA',
    vramGo: 6,
    // Corrigé le 2026-11-17 (vérification quotidienne IA) : légère dérive
    // haussière confirmée par plusieurs sources indépendantes -- LeBonCoin
    // (cartes 6Go seules) 130€/170€, eBay.de vente conclue 110€ -- médiane
    // au-dessus de l'ancien moyen (140€). Hausse modérée (+10-15%),
    // nettement sous le signal du pipeline eBay (224€, retenu comme trop
    // haut par rapport aux relevés directs).
    //
    // Recorrigé le 2026-12-27 (vérification quotidienne IA) : léger retour
    // en arrière après 6 semaines. 6 annonces LeBonCoin indépendantes de
    // cartes 6Go seules (hors variante Super) relevées ce jour : Gigabyte
    // 130€, Asus OC 130€, KFA2 120€, Palit 120€, EVGA 140€, Gigabyte OC
    // 90€ -- médiane ~125€, nettement sous l'ancien moyen (155€). Écart
    // (-19%) hors tolérance (~15%) mais corroboré par 6 sources
    // convergentes, donc action malgré un changement <30% (seuil des 2
    // sources strictes non requis mais largement dépassé). Signalé pour
    // mémoire : le prix actuellement affiché sur le site vient de
    // l'override eBay (`gpuOverrides.json`, ~240€, hors périmètre de cette
    // routine) qui reste nettement au-dessus de cette base et du marché
    // réel observé -- même type de dérive (override surestimé non
    // rejeté par le pipeline) que l'incident du 2026-09-27, à surveiller.
    min: 100,
    moyen: 130,
    max: 165,
    dateMaj: '2026-12-27',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.92,
    tier: 2,
  },
  {
    id: 'rtx-2060-super',
    nom: 'RTX 2060 Super',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-12-20 (vérification quotidienne IA) : 3 sources
    // convergent au-dessus de l'ancien moyen (160€) : LeBonCoin (carte seule
    // 180€, Ventus 12G OC 189€) et resaleprices.com (moyenne ~173€, 98
    // annonces). min relevé de 130 à 140€, moyen de 160 à 175€, max de 190 à
    // 205€.
    min: 140,
    moyen: 175,
    max: 205,
    dateMaj: '2026-12-20',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.93,
    tier: 3,
  },
  {
    id: 'rtx-2070',
    nom: 'RTX 2070',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-11-15 : base figée depuis le 08-24. 3 sources
    // indépendantes convergent au-dessus de l'ancien moyen (142€) :
    // LeBonCoin (carte seule, état "bon", 150€), resaleprices.com (moyenne
    // ~155€ convertie), bestvaluegpu.com (~151€) et gpudojo.de/uk (occasion
    // dès 160€/£157). Cohérent avec la RTX 2070 Super (corrigée le 11-09 à
    // moyen=200€) : 155/200 ≈ 77,5%, écart Super/non-Super plausible.
    //
    // Recorrigé le 2026-12-02 (vérification quotidienne IA, rotation
    // matériel récent) : 2 signaux convergents au-dessus de l'ancien moyen
    // (155€) -- LeBonCoin carte seule (8Go, hors variantes "Super") à 150€
    // et 220€, médiane ~185€ ; et le pipeline eBay qui accepte un écart
    // stable +48% sur plusieurs jours (223€ le 12-01, 229€ aujourd'hui).
    // Révision modérée (+13%, sous le seuil des 30% nécessitant 2 sources
    // indépendantes strictes).
    min: 140,
    moyen: 175,
    max: 210,
    dateMaj: '2026-12-02',
    faciliteRevente: 0.62,
    decoteAnciennete: 0.92,
    tier: 3,
  },
  {
    id: 'rtx-2070-super',
    nom: 'RTX 2070 Super',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-11-09 : 2 annonces LeBonCoin indépendantes (Gigabyte
    // 8Go "parfait état" 230€, carte seule 199€) + repère bestvaluegpu
    // occasion eBay ~219€ convergent au-dessus de l'ancien moyen (158€,
    // +27%).
    min: 150,
    moyen: 200,
    max: 235,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.62,
    decoteAnciennete: 0.92,
    tier: 3,
  },
  {
    id: 'rtx-2080',
    nom: 'RTX 2080',
    marque: 'NVIDIA',
    vramGo: 8,
    min: 150,
    moyen: 185,
    max: 220,
    dateMaj: '2026-10-25',
    faciliteRevente: 0.58,
    decoteAnciennete: 0.91,
    tier: 3,
  },
  {
    id: 'rtx-2080-super',
    nom: 'RTX 2080 Super',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-12-08 (vérification quotidienne IA, priorité 2 --
    // jamais vérifiée individuellement depuis le 10-12). 2 annonces LeBonCoin
    // indépendantes de cartes seules (modèle exact, hors PC complet) : MSI
    // GeForce RTX 2080 Super Gaming X Trio "très bon état" 250€ et "bon état"
    // 300€ -- médiane ~275€, nettement au-dessus de l'ancien moyen (230€,
    // -16%). Un troisième résultat (ASUS ROG Strix, 850€) écarté comme
    // aberrant (prix bien trop élevé pour de l'occasion, probable confusion
    // avec une annonce neuve ou mal classée).
    min: 200,
    moyen: 260,
    max: 310,
    dateMaj: '2026-12-08',
    faciliteRevente: 0.58,
    decoteAnciennete: 0.91,
    tier: 3,
  },
  {
    id: 'rtx-2080-ti',
    nom: 'RTX 2080 Ti',
    marque: 'NVIDIA',
    vramGo: 11,
    // Corrigé le 2026-11-20 (vérification quotidienne IA) : fourchette
    // élargie côté haut -- cluster bas LeBonCoin 280-285€ (confirme le min
    // inchangé) mais 3 sources indépendantes situent les modèles haut de
    // gamme nettement plus haut (MSI 450€, ASUS ROG Strix "très bon état"
    // 550€, Zotac AMP Extreme 700€) : le marché réel dépasse l'ancien
    // plafond (350€).
    min: 220,
    moyen: 300,
    max: 480,
    dateMaj: '2026-11-20',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 3,
  },

  // --- Ampere (RTX 30) / RDNA2 (RX 6000) ---
  {
    id: 'rtx-3050',
    nom: 'RTX 3050',
    marque: 'NVIDIA',
    vramGo: 8,
    // Recalibré le 2026-11-05 : 3 annonces LeBonCoin indépendantes (MSI
    // Ventus 2X 8Go 170€, Zotac 8Go 200€, variante Low Profile 6Go 225€)
    // toutes au-dessus de l'ancien max (190€) -- base relevée en
    // conséquence, nettement sous la valeur eBay rejetée par le pipeline
    // (346.94€).
    min: 130,
    moyen: 175,
    max: 220,
    dateMaj: '2026-11-05',
    faciliteRevente: 0.68,
    decoteAnciennete: 0.96,
    tier: 2,
  },
  {
    id: 'rx-6600',
    nom: 'RX 6600',
    marque: 'AMD',
    vramGo: 8,
    // Recorrigé le 2026-12-28 (vérification quotidienne IA) : 1res annonces
    // LeBonCoin peer-to-peer directes trouvées pour ce composant (3
    // tentatives infructueuses les 12-19/12-27) -- 2 cartes seules RX 6600
    // (non-XT) : Sapphire Pulse 180€, Sapphire (modèle standard) 200€,
    // médiane ~190€, nettement sous la base du 12-19 (235€, fixée faute de
    // mieux sur un ratio neuf indirect) et sous l'override eBay (effectif
    // 302,29€ au 12-28, qui reste hors périmètre de cette routine). moyen
    // ramené de 235 à 195€ (min 210->165, max 270->225).
    min: 165,
    moyen: 195,
    max: 225,
    dateMaj: '2026-12-28',
    faciliteRevente: 0.68,
    decoteAnciennete: 0.97,
    tier: 3,
  },
  {
    id: 'rx-6600-xt',
    nom: 'RX 6600 XT',
    marque: 'AMD',
    vramGo: 8,
    // Recalibré le 2026-11-09 : cluster LeBonCoin carte seule (XFX ~220€,
    // MSI Mech 2X ~300€, Sapphire Nitro+ ~450€) médiane ~300€, cohérent
    // avec l'override eBay déjà accepté (336€) -- ancienne base (260€)
    // légèrement sous le marché.
    min: 240,
    moyen: 300,
    max: 355,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.97,
    tier: 3,
  },
  {
    id: 'rx-6650-xt',
    nom: 'RX 6650 XT',
    marque: 'AMD',
    vramGo: 8,
    // Corrigé le 2026-12-07 (vérification quotidienne IA) : base figée
    // depuis le 08-24, l'override eBay actif (301,04€, gelé depuis le
    // 10-16 car les requêtes suivantes ont toutes été rejetées >60% vs
    // cette base ancienne) la laissait déjà sous-évaluée. 3 signaux
    // convergents au-dessus de l'ancien moyen (210€) : la carte cousine
    // RX 6600 XT (tier proche) s'échange 220-350€ sur LeBonCoin ; les prix
    // neufs pratiqués par les revendeurs (Cowcotland/TopAchat/Materiel.net)
    // sur les dernières promos restent 339-459€ même en solde, impliquant
    // un neuf courant plutôt 350-450€ -- neuf×0,7 ≈ 245-315€ occasion ; et
    // l'override eBay d'octobre (260,7/301,04/363,7€, données de ventes
    // réelles) reste dans cette même zone. Revalorisation au niveau de
    // ces repères convergents plutôt que de l'ancienne base.
    min: 235,
    moyen: 280,
    max: 330,
    dateMaj: '2026-12-07',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.97,
    tier: 3,
  },
  {
    id: 'rtx-3060',
    nom: 'RTX 3060',
    marque: 'NVIDIA',
    vramGo: 12,
    // Corrigé le 2026-11-17 (vérification quotidienne IA) : hausse
    // confirmée par 4 annonces LeBonCoin indépendantes (RTX 3060 12Go
    // seule) à 220€/230€/250€/300€, et par la pénurie GDDR6 documentée
    // (NVIDIA a relancé la production de la 3060 12Go en 2026 faute
    // d'alternative -- neuf désormais 390-530€ contre ~280-340€ avant,
    // neuf×0,7 implique ~275-370€ occasion, cohérent avec les annonces).
    min: 220,
    moyen: 260,
    max: 310,
    dateMaj: '2026-11-17',
    faciliteRevente: 0.82,
    decoteAnciennete: 0.99,
    tier: 3,
  },
  {
    id: 'rtx-3060-ti',
    nom: 'RTX 3060 Ti',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-12-26 (vérification quotidienne IA) : carte en fin de
    // vie commerciale (remplacée par la RTX 5060 Ti 8Go), neuf résiduel
    // ~399,95€ (LDLC/NVIDIA Marketplace). 3 annonces LeBonCoin indépendantes
    // de cartes seules (Ventus 2X 8G 190€, Founders Edition 200-250€) plus
    // une source d'analyse de marché (Accio, ~200-230€) convergent nettement
    // sous l'ancien moyen (270€), devenu trop élevé depuis le 11-11.
    min: 180,
    moyen: 225,
    max: 270,
    dateMaj: '2026-12-26',
    faciliteRevente: 0.78,
    decoteAnciennete: 0.99,
    tier: 3,
  },
  {
    id: 'rx-6700-xt',
    nom: 'RX 6700 XT',
    marque: 'AMD',
    vramGo: 12,
    // Recalibré le 2026-10-13 : cluster LeBonCoin (PowerColor ~250€, FE
    // ~285€, Nitro+ ~350€) centré ~290€, légèrement au-dessus de la base
    // d'août sous l'effet de la hausse GDDR6 -- ajustement modéré.
    min: 245,
    moyen: 280,
    max: 315,
    dateMaj: '2026-10-13',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rx-6750-xt',
    nom: 'RX 6750 XT',
    marque: 'AMD',
    vramGo: 12,
    min: 235,
    moyen: 265,
    max: 295,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rtx-3070',
    nom: 'RTX 3070',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-12-20 (vérification quotidienne IA) : base figée depuis
    // le 08-24 (~4 mois). 3 sources indépendantes convergent nettement
    // au-dessus de l'ancien moyen (260€) : xyrotek.com (cote LeBonCoin FR du
    // 11/11/2026, médiane 310€, fourchette centrale 300-335€ sur 15
    // annonces), pcprice.watch (médiane ventes conclues eBay ~290€) et
    // resaleprices.com (moyenne ~297€, 296 annonces, maj 01/12/2026). min
    // relevé de 230 à 260€, moyen de 260 à 295€, max de 292 à 330€.
    min: 260,
    moyen: 295,
    max: 330,
    dateMaj: '2026-12-20',
    faciliteRevente: 0.78,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rtx-3070-ti',
    nom: 'RTX 3070 Ti',
    marque: 'NVIDIA',
    vramGo: 8,
    // Recalibré le 2026-11-14 : entrée jamais retouchée depuis le 08-24,
    // retombée sous le marché réel. 4 annonces LeBonCoin indépendantes de
    // cartes seules convergent vers 300-350€ (Palit GameRock "très bon
    // état" 350€, MSI 300€, Gigabyte Gaming OC 300€, Founders Edition
    // "état neuf" 350€).
    min: 270,
    moyen: 320,
    max: 365,
    dateMaj: '2026-11-14',
    faciliteRevente: 0.75,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rx-6800',
    nom: 'RX 6800',
    marque: 'AMD',
    vramGo: 16,
    min: 288,
    moyen: 320,
    max: 355,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.62,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rx-6800-xt',
    nom: 'RX 6800 XT',
    marque: 'AMD',
    vramGo: 16,
    min: 335,
    moyen: 370,
    max: 405,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.62,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rtx-3080',
    nom: 'RTX 3080',
    marque: 'NVIDIA',
    vramGo: 10,
    // Corrigé le 2026-11-09 : 3 annonces LeBonCoin indépendantes pour la
    // carte seule (ZOTAC AMP Holo "très bon état" 500€, autre carte 499€,
    // Founders Edition 350€) -- médiane nettement au-dessus de l'ancien
    // moyen (380€, figé depuis le 08-24).
    min: 350,
    moyen: 430,
    max: 500,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.75,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rx-6900-xt',
    nom: 'RX 6900 XT',
    marque: 'AMD',
    vramGo: 16,
    // Recalibré le 2026-11-09 : base figée depuis le 08-24, nettement sous
    // le marché -- prix neuf actuel ~700-900€ (gpuprix France,
    // comparateur-gamer/Amazon.fr) implique un occasion ~525-630€ via le
    // ratio 0.7, cohérent avec l'override eBay déjà accepté à 669,69€ le
    // 2026-11-08 mais jamais reporté en base. Pas d'annonce LeBonCoin
    // exploitable (carte rare en occasion), ajustement prudent basé sur
    // le neuf.
    min: 470,
    moyen: 550,
    max: 630,
    dateMaj: '2026-11-09',
    faciliteRevente: 0.58,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rtx-3080-ti',
    nom: 'RTX 3080 Ti',
    marque: 'NVIDIA',
    vramGo: 12,
    // Corrigé le 2026-12-21 : base figée depuis le 10-07. LeBonCoin (cartes
    // seules demandées, cluster 400-650€) + eBay.de pro (590€) + presse
    // FR/UK (Clubic, Fnac, Cowcotland, Notebookcheck/CeX) confirmant une
    // pénurie GDDR/DRAM ayant fait grimper les GPU courant 2026 -- hausse
    // réelle mais nettement en-deçà du prix eBay rejeté (889€, outlier).
    min: 450,
    moyen: 560,
    max: 680,
    dateMaj: '2026-12-21',
    faciliteRevente: 0.7,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rx-6950-xt',
    nom: 'RX 6950 XT',
    marque: 'AMD',
    vramGo: 16,
    min: 450,
    moyen: 525,
    max: 600,
    dateMaj: '2026-10-14',
    faciliteRevente: 0.58,
    decoteAnciennete: 0.98,
    tier: 4,
  },
  {
    id: 'rtx-3090',
    nom: 'RTX 3090',
    marque: 'NVIDIA',
    vramGo: 24,
    // Corrigé le 2026-10-18 : demande IA/LLM local (24Go VRAM) qui tire les
    // prix réels au-dessus de l'ancienne base. LeBonCoin (plusieurs annonces
    // indépendantes) : EVGA FTW3 Ultra "très bon état" 1190€, ASUS ROG STRIX
    // OC "état neuf" 919€, 2 Founders Edition à 799-800€, Zotac Trinity OC
    // 1300€ ; eBay.de (vendeurs FR) : ASUS TUF Gaming vendue ~680€ (08/2026).
    // Transactions réelles regroupées 680-1300€, nettement au-dessus de
    // l'ancienne fourchette 600/730/870€.
    //
    // Re-corrigé le 2026-11-17 (vérification quotidienne IA) : la demande
    // IA locale continue de pousser les prix, confirmée par 2 sources
    // indépendantes -- annonces LeBonCoin cartes seules (FE 740€, MSI
    // Gaming X Trio 1000€, cartes haut de gamme jusqu'à 1200-1900€) et
    // plusieurs guides matériel IA/LLM local (fluence.network, pulse.bot,
    // d-central.tech, convly.ai) documentant un coût GPU en hausse pour les
    // builds dual-3090 entre janvier et mai 2026. Fourchette relevée
    // conservée proche des valeurs "typiques" citées (850-1000$) plutôt que
    // des extrêmes ; le signal du pipeline eBay (3011€) reste un outlier
    // non corroboré (aucune annonce trouvée au-delà de ~1900€).
    //
    // Re-corrigé le 2026-12-02 (vérification quotidienne IA) : la demande
    // IA/LLM locale continue de pousser le marché à la hausse. 2 sources
    // indépendantes au-dessus de l'ancien moyen (950€) : resaleprices.com
    // (relevé 14/11, moyenne eBay US ≈1626$ ≈1500€, +29% sur 90j) et un
    // consensus de discussion FR (Dealabs) situant l'occasion "légitime"
    // autour de 1200-1300€. Pas d'annonce LeBonCoin FR datée trouvée ce
    // jour (confiance modérée) -- ajustement prudent plutôt qu'un
    // alignement complet sur ces repères, à recibler avec une recherche
    // LeBonCoin directe au prochain cycle.
    //
    // Re-corrigé le 2026-12-25 (vérification quotidienne IA) : la hausse
    // tirée par la demande IA/LLM local semble s'être stabilisée, voire
    // avoir reflué depuis début décembre plutôt que de continuer à grimper
    // comme supposé le 12-02. Annonces LeBonCoin directes (cartes seules,
    // hors PC complets, hors outlier isolé à 1900€) regroupées entre 740€
    // et 1000€ (médiane ~825-850€), corroborées par 2 sources indépendantes
    // sur la tendance de demande IA/LLM (d-central.tech, dev.to "Used RTX
    // 3090 Buying Guide 2026"). moyen ramené de 1150 à 950€, min de 900 à
    // 750€, max de 1700 à 1300€.
    min: 750,
    moyen: 950,
    max: 1300,
    dateMaj: '2026-12-25',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.97,
    tier: 5,
  },
  {
    id: 'rtx-3090-ti',
    nom: 'RTX 3090 Ti',
    marque: 'NVIDIA',
    vramGo: 24,
    min: 750,
    moyen: 850,
    max: 950,
    dateMaj: '2026-10-14',
    faciliteRevente: 0.62,
    decoteAnciennete: 0.97,
    tier: 5,
  },

  // --- Génération actuelle (RTX 40 / RX 7000 / Intel Arc) ---
  {
    id: 'arc-a750',
    nom: 'Intel Arc A750',
    marque: 'Intel',
    vramGo: 8,
    min: 115,
    moyen: 140,
    max: 165,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.45,
    decoteAnciennete: 0.95,
    tier: 3,
  },
  {
    id: 'arc-a770',
    nom: 'Intel Arc A770',
    marque: 'Intel',
    vramGo: 16,
    min: 150,
    moyen: 180,
    max: 210,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.42,
    decoteAnciennete: 0.95,
    tier: 3,
  },
  {
    id: 'rx-7600',
    nom: 'RX 7600',
    marque: 'AMD',
    vramGo: 8,
    // Corrigé le 2026-12-03 (vérification quotidienne IA) : base figée
    // depuis le 08-24, jamais réévaluée individuellement. Neuf remonté
    // nettement (pénurie GDDR/mémoire) : comparateur-gamer.fr médiane 420€/
    // min 375€ (18/10/2026), Grosbill 399,90€, LDLC (ASRock Challenger)
    // 499,95€ -- loin de l'ancien repère (gpuprix 289€, stale juin 2026).
    // LeBonCoin occasion carte seule : 275€ et 350€ (prix demandés).
    // Sanity check neuf×0,7 ≈ 280-294€, cohérent avec l'occasion observée
    // et avec la RX 7600 XT (300/350/400€, maj 10-14) qui reste au-dessus.
    min: 235,
    moyen: 275,
    max: 315,
    dateMaj: '2026-12-03',
    faciliteRevente: 0.68,
    decoteAnciennete: 1.0,
    tier: 3,
  },
  {
    id: 'rx-7600-xt',
    nom: 'RX 7600 XT',
    marque: 'AMD',
    vramGo: 16,
    min: 300,
    moyen: 350,
    max: 400,
    dateMaj: '2026-10-14',
    faciliteRevente: 0.65,
    decoteAnciennete: 1.0,
    tier: 3,
  },
  {
    id: 'rtx-4060',
    nom: 'RTX 4060',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-12-31 (vérification quotidienne IA, priorité 2 --
    // jamais réévaluée individuellement depuis la création de la base).
    // 4 sources indépendantes convergentes : LeBonCoin (PNY 8Go 245€, MSI
    // Ventus 2X Black OC 300€, carte 8Go 299€), Materiel.net occasion
    // (Gainward Python II 331,45€), LDLC reconditionné (ASUS Dual EVO OC
    // 8G 299,99€), Rakuten occasion (dès 280€). Fourchette observée
    // 245-331€, nettement au-dessus de l'ancien moyen (240€, +17%),
    // cohérent avec la pénurie mémoire documentée sur ce segment.
    min: 220,
    moyen: 280,
    max: 330,
    dateMaj: '2026-12-31',
    faciliteRevente: 0.92,
    decoteAnciennete: 1.03,
    tier: 4,
  },
  {
    id: 'rtx-4060-ti',
    nom: 'RTX 4060 Ti',
    marque: 'NVIDIA',
    vramGo: 8,
    min: 305,
    moyen: 340,
    max: 375,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.03,
    tier: 4,
  },
  {
    id: 'arc-b570',
    nom: 'Intel Arc B570',
    marque: 'Intel',
    vramGo: 10,
    min: 200,
    moyen: 230,
    max: 260,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.5,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'arc-b580',
    nom: 'Intel Arc B580',
    marque: 'Intel',
    vramGo: 12,
    min: 225,
    moyen: 258,
    max: 290,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.5,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'rx-7700-xt',
    nom: 'RX 7700 XT',
    marque: 'AMD',
    vramGo: 12,
    min: 365,
    moyen: 400,
    max: 435,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.7,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'rx-7800-xt',
    nom: 'RX 7800 XT',
    marque: 'AMD',
    vramGo: 16,
    // Corrigé le 2026-12-20 (vérification quotidienne IA) : base figée depuis
    // le 08-24 (~4 mois). Carte quasi introuvable en neuf depuis l'été 2025
    // (derniers prix neuf connus 520-600€), la rareté a tiré l'occasion
    // nettement à la hausse -- 3 sources indépendantes : flipdeal.fr
    // (médiane LeBonCoin 580€, Vinted 630€, déc. 2026), racingtech.fr
    // (médiane 550€ sur 77 annonces/30j, fourchette centrale 490-650€) et
    // pcprice.watch (médiane ventes conclues eBay ~499€ sur 77 ventes/90j).
    // moyen porté à 510€ (prudent, entre la médiane ventes conclues et les
    // demandées FR, sous le bas de la fourchette neuf 520€) plutôt qu'aligné
    // sur le haut de fourchette. min relevé de 375 à 440€, max de 448 à 590€.
    min: 440,
    moyen: 510,
    max: 590,
    dateMaj: '2026-12-20',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'rtx-4070',
    nom: 'RTX 4070',
    marque: 'NVIDIA',
    vramGo: 12,
    // Corrigé le 2026-12-19 (vérification quotidienne IA) : base figée
    // depuis le 10-19, le pipeline eBay a rejeté 912.55€ (outlier, non
    // corroboré). 2 sources indépendantes trouvent un marché d'occasion
    // nettement au-dessus de l'ancienne base (carte discontinuée, pénurie
    // GDDR6/VRAM) : LDLC occasion (RTX 4070 Windforce OC, "dernier prix"
    // 629.95€) et Rakuten.fr marketplace occasion (MSI Ventus 2X 12G OC dès
    // 499.99€, Founders Edition dès 540€). min relevé de 390 à 420€, moyen
    // de 430 à 510€ (prudent, sous le milieu 500-630 observé), max de 470 à
    // 620€ (sous le prix LDLC canal garanti, qui inclut une prime logique).
    min: 420,
    moyen: 510,
    max: 620,
    dateMaj: '2026-12-19',
    faciliteRevente: 0.88,
    decoteAnciennete: 1.03,
    tier: 5,
  },
  {
    id: 'rtx-4070-super',
    nom: 'RTX 4070 Super',
    marque: 'NVIDIA',
    vramGo: 12,
    min: 550,
    moyen: 610,
    max: 700,
    dateMaj: '2026-10-15',
    faciliteRevente: 0.88,
    decoteAnciennete: 1.04,
    tier: 5,
  },
  {
    id: 'rx-7900-gre',
    nom: 'RX 7900 GRE',
    marque: 'AMD',
    vramGo: 16,
    // Ajusté le 2026-10-26 : jamais revérifié depuis le 08-24. Pas d'annonce
    // LeBonCoin "7900 GRE" exploitable (confiance modérée), mais neuf DE actuel
    // ~799€ (gpuprix.com) et tendance eBay US $525->$660 en 5 mois (gpupoet.com,
    // oct. 2026, soit ~488€->614€) pointent tous deux au-dessus de l'ancienne
    // base -- ajustement modéré (~+12%).
    min: 480,
    moyen: 540,
    max: 590,
    dateMaj: '2026-10-26',
    faciliteRevente: 0.6,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'rtx-4070-ti',
    nom: 'RTX 4070 Ti',
    marque: 'NVIDIA',
    vramGo: 12,
    // Corrigé le 2026-11-17 (vérification quotidienne IA) : hausse modérée
    // confirmée par Materiel.net occasion (Gigabyte GAMING OC, modèle de
    // base, 841,46€) et 2 annonces LeBonCoin (700€/800€, "très bon état",
    // non bundle) -- cohérent avec la pénurie GDDR6/GDDR7 qui pousse aussi
    // le neuf à la hausse. Hausse limitée à <15% ; le signal du pipeline
    // eBay (1240€) mélange probablement des annonces 4070 Ti Super
    // (confusion fréquente de variante sur LeBonCoin/eBay).
    min: 680,
    moyen: 770,
    max: 870,
    dateMaj: '2026-11-17',
    faciliteRevente: 0.8,
    decoteAnciennete: 1.03,
    tier: 5,
  },
  {
    id: 'rtx-4070-ti-super',
    nom: 'RTX 4070 Ti Super',
    marque: 'NVIDIA',
    vramGo: 16,
    // Corrigé le 2026-10-26 : jamais revérifié individuellement depuis le
    // calibrage initial du 08-24. Neuf FR actuel 1336-1464€ (gpupricehistory.com)
    // -- la base avait largement décroché du marché. 3 annonces LeBonCoin carte
    // seule 500/750/850€ (médiane ~750€) + tendance eBay US +23,1% sur la
    // période (gpupoet.com, oct. 2026) convergent vers une fourchette nettement
    // plus haute.
    min: 750,
    moyen: 870,
    max: 1000,
    dateMaj: '2026-10-26',
    faciliteRevente: 0.8,
    decoteAnciennete: 1.04,
    tier: 5,
  },
  {
    id: 'rx-7900-xt',
    nom: 'RX 7900 XT',
    marque: 'AMD',
    vramGo: 20,
    min: 580,
    moyen: 630,
    max: 680,
    dateMaj: '2026-10-15',
    faciliteRevente: 0.6,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'rtx-4080',
    nom: 'RTX 4080',
    marque: 'NVIDIA',
    vramGo: 16,
    // Recalibré le 2026-10-13 : jamais retouché depuis le 24/08 malgré la
    // pénurie GDDR/DRAM qui pousse les prix neufs et occasion à la hausse
    // sur ce segment. 2 annonces d'occasion réelles pour la carte EXACTE
    // (non-Super) : eBay.de 790€ (particulier FR), LeBonCoin (Gainward
    // Phantom) 1250€ ; tracker eBay gpupoet en hausse continue depuis août.
    min: 800,
    moyen: 950,
    max: 1150,
    dateMaj: '2026-10-13',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.02,
    tier: 5,
  },
  {
    id: 'rtx-4080-super',
    nom: 'RTX 4080 Super',
    marque: 'NVIDIA',
    vramGo: 16,
    // Corrigé le 2026-12-12 (vérification quotidienne IA, priorité 2 --
    // jamais vérifiée individuellement depuis le 10-07). 2 sources
    // indépendantes confirment une hausse nette liée à la pénurie GDDR/DRAM :
    // racingtech.fr (médiane LeBonCoin 1200€, 08-12-2026, seuil "bonne
    // affaire" 860€) et zeus-pc.com (occasion ~975€ courant sept-oct, neuf
    // grimpé à ~2033€ le 10-11, confirmant la trajectoire haussière) --
    // cohérent avec le contexte marché général (hausses tarifaires AMD/NVIDIA
    // non freinées par le Black Friday, cowcotland nov-déc 2026).
    min: 870,
    moyen: 1150,
    max: 1400,
    dateMaj: '2026-12-12',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.03,
    tier: 5,
  },
  {
    id: 'rx-7900-xtx',
    nom: 'RX 7900 XTX',
    marque: 'AMD',
    vramGo: 24,
    // Corrigé le 2026-12-12 (vérification quotidienne IA, priorité 2 --
    // jamais vérifiée individuellement depuis le 10-15). 2 sources
    // indépendantes confirment que ce modèle est anormalement touché par la
    // pénurie GDDR/DRAM (contrairement aux RX 7900 GRE/XT, restées stables) :
    // racingtech.fr (médiane LeBonCoin 1000€, 01-12-2026, seuil "bonne
    // affaire" 820€, mais -18,3%/7j -- début de correction) et cowcotland.com
    // (neuf passé de 1199,90€ à 1409,90€ en une semaine, +17,5%, sept. 2026) --
    // sanity-check neuf×0,7 (~987€) cohérent avec la médiane occasion.
    min: 820,
    moyen: 970,
    max: 1150,
    dateMaj: '2026-12-12',
    faciliteRevente: 0.62,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'rtx-4090',
    nom: 'RTX 4090',
    marque: 'NVIDIA',
    vramGo: 24,
    // Corrigé le 2026-11-11 : base figée depuis le 08-24. Production
    // arrêtée fin 2024 + pénurie mémoire 2026 tirent le marché vers le
    // haut. LeBonCoin (cartes seules) : entrée de gamme 1350-1700€, milieu
    // 1999-2250€, haut de gamme FE/ROG Strix 2800-3300€ ; estimation
    // tech-insider.org 2300-3000€ d'occasion, marché allemand ~2104€. Le
    // moyen (2150€) restait correct mais le plafond (2350€) sous-estimait
    // nettement le haut de gamme.
    min: 2050,
    moyen: 2350,
    max: 2900,
    dateMaj: '2026-11-11',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.05,
    tier: 5,
  },

  // --- Toute dernière génération (RTX 50 / RX 9000) ---
  {
    id: 'rx-9070',
    nom: 'RX 9070',
    marque: 'AMD',
    vramGo: 16,
    // Corrigé le 2026-11-28 (vérification quotidienne IA, priorité 2 -- base
    // figée depuis le 08-24, jamais revue individuellement) : l'ancienne
    // fourchette (555/600/645) était aberrante -- quasi égale voire
    // supérieure au prix NEUF constaté (MSRP UE 629€, Cowcotland "RX 9070
    // presque au MSRP en France" ~636€, tracker gpuprix convergent
    // ~550-580€), ce qui est implausible pour une carte d'occasion. Sanity
    // check neuf(~550-630€) x0.7 ≈ 385-440€, cohérent avec la nouvelle
    // fourchette.
    min: 380,
    moyen: 430,
    max: 480,
    dateMaj: '2026-11-28',
    faciliteRevente: 0.7,
    decoteAnciennete: 1.05,
    tier: 5,
  },
  {
    id: 'rx-9070-xt',
    nom: 'RX 9070 XT',
    marque: 'AMD',
    vramGo: 16,
    min: 580,
    moyen: 660,
    max: 760,
    dateMaj: '2026-11-13',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.05,
    tier: 5,
  },
  {
    id: 'rtx-5060',
    nom: 'RTX 5060',
    marque: 'NVIDIA',
    vramGo: 8,
    // Corrigé le 2026-12-24 (vérification quotidienne IA) : base jamais
    // réévaluée depuis sa création (08-24), désormais très stale. 3 sources
    // indépendantes confirment une flambée du neuf depuis cette date :
    // Cowcotland #102568 (455€, +13% en 8j) puis #103413 Black Friday
    // (516,90€) ; TechSpot GPU Pricing Q3 2026 (+23% vs juillet). neuf×0,7
    // sur 455-517€ ≈ 319-362€, l'ancien moyen (335€) est désormais trop bas.
    min: 390,
    moyen: 430,
    max: 480,
    dateMaj: '2026-12-24',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.06,
    tier: 4,
  },
  {
    id: 'rtx-5060-ti',
    nom: 'RTX 5060 Ti',
    marque: 'NVIDIA',
    vramGo: 16,
    // Recorrigé le 2026-12-28 (vérification quotidienne IA) : la pénurie
    // GDDR7 qui justifiait la hausse du 11-16 s'est nettement résorbée.
    // Neuf France 16Go aujourd'hui ~469,99-579€ sur la marketplace NVIDIA FR
    // (ASUS Prime O16G 549€, Gigabyte Gaming OC 16G 579€, MSI Gaming OC 16G
    // 559€, Gainward Python III OC 469,99€ en promo) -- loin des
    // 819,95-1079,95€ relevés en novembre. Occasion confirmée en direct sur
    // LeBonCoin : MSI Inspire 2X 16Go "neuve jamais ouverte" 500€, Gigabyte
    // Eagle Max OC 16Go "très bon état" 560€ ; un témoignage récurrent situe
    // aussi des 16Go d'occasion courantes autour de 300€. Sanity-check
    // neuf×0,7 ≈ 330-405€. moyen ramené de 660 à 440€ (min 580->380, max
    // 760->520), au centre de ces repères. Note : le prix effectif affiché
    // sur le site vient de l'override eBay (gpuOverrides.json, ~960€),
    // nettement au-dessus de cette base révisée -- hors périmètre de cette
    // routine (voir PRICE_REVIEW.md, signalé depuis le 12-25).
    min: 380,
    moyen: 440,
    max: 520,
    dateMaj: '2026-12-28',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.06,
    tier: 5,
  },
  {
    id: 'rtx-5070',
    nom: 'RTX 5070',
    marque: 'NVIDIA',
    vramGo: 12,
    min: 650,
    moyen: 720,
    max: 800,
    dateMaj: '2026-10-12',
    faciliteRevente: 0.9,
    decoteAnciennete: 1.06,
    tier: 5,
  },
  {
    id: 'rtx-5070-ti',
    nom: 'RTX 5070 Ti',
    marque: 'NVIDIA',
    vramGo: 16,
    // Corrigé le 2026-12-13 (vérification quotidienne IA) : base jamais
    // réévaluée individuellement depuis sa création (08-24), désormais
    // nettement stale. Relevés neuf FR très récents et datés (01-08/12/2026) :
    // LaBonneConfig (comparateur, relevé 07/12) médiane ~1799,95€, moins cher
    // 1459,99€ (Joybuy/PNY) ; Fnac 1469,99€ (relevé 01/12) ; Ouest-France
    // (08/12) MSI à 1690,94€. Confirme la poursuite de la hausse au-delà du
    // pic Black Friday déjà élevé (Cowcotland : 1349,90€ fin nov.), cohérent
    // avec la pénurie GDDR7/DRAM déjà documentée sur les RTX 5080/5090/5060 Ti
    // (même génération). Sanity check neuf×0,7 sur ces relevés ≈ 1022-1260€,
    // nettement au-dessus de l'ancien plafond (1050€).
    //
    // Corrigé le 2026-12-24 (vérification quotidienne IA) : le marché neuf
    // s'est en fait détendu par rapport aux pics du 12-13 -- LDLC liste
    // aujourd'hui plusieurs modèles entre 1079,95€ (MSI Ventus 3X) et
    // 1349,95€ (ASUS PRIME/Gainward), nettement sous les 1459-1800€ relevés
    // le 12-13. Une occasion pro (Materiel.net, Gainward Phantom) à 890,95€
    // corrobore une occasion désormais sous l'ancien plancher (1000€).
    // Sanity check neuf×0,7 sur la fourchette LDLC actuelle ≈ 756-945€,
    // cohérent avec le nouveau moyen. Confiance modérée (marché très
    // volatil, à reconfirmer si de nouveaux relevés divergent).
    min: 850,
    moyen: 1000,
    max: 1250,
    dateMaj: '2026-12-24',
    faciliteRevente: 0.9,
    decoteAnciennete: 1.07,
    tier: 5,
  },
  {
    id: 'rtx-5080',
    nom: 'RTX 5080',
    marque: 'NVIDIA',
    vramGo: 16,
    // Recorrigé le 2026-10-16 : neuf LDLC passé de 1749,95€ (13/09) à
    // 1849,95€ min (09/10 et 12/10, 2 relevés materiel-gamer.com) suite à la
    // pénurie GDDR/DRAM ; 1 annonce LeBonCoin occasion réelle (KFA2 1-Click
    // OC, "quasi neuve") à 1050€ ; sanity-check neufx0,7 ~ 1295€, cohérent
    // avec la fourchette corrigée. L'ancienne base (980€, maj 10-07) était
    // devenue stale face à cette hausse neuf réelle et documentée.
    //
    // Corrigé le 2026-11-11 : pénurie mondiale de mémoire GDDR7 (production
    // réorientée vers la HBM/IA) confirmée par plusieurs sources (oct-nov
    // 2026) -- la RTX 5080 a disparu du site Nvidia US fin octobre, neuf
    // France désormais >1800€ (economiematin.fr 02/11, noobfeed.com,
    // tech-insider.org), contre ~969-1339€ en août (tech-insider.org) ;
    // confirmé par generation-nt.com/cowcotland.com/clubic.com/galaxus.fr
    // sur la pénurie généralisée GDDR7. L'occasion (~70-80% du neuf) doit
    // suivre proportionnellement.
    //
    // Recorrigé le 2026-12-05 (vérification quotidienne IA) : la hausse du
    // 11-11 s'avère avoir surcorrigé. 4 sources indépendantes convergent
    // aujourd'hui nettement sous la fourchette actuelle : resaleprices.com
    // (moyenne $1355 ≈ 1250€, fourchette "fair" $1172-1386 ≈ 1080-1280€),
    // jawa.gg (prix de vente moyen $1242-1347 ≈ 1150-1250€), eBay.de ventes
    // conclues (1000-1540€, majorité 1000-1330€) et LeBonCoin (annonces
    // occasion 1000-1300€, ~1300€ pour "comme neuf"). moyen ramené de 1550
    // à 1250€, min de 1300 à 1100€, max de 1800 à 1500€.
    //
    // Recorrigé le 2027-01-01 (vérification quotidienne IA) : nouvelle
    // hausse nette confirmée par 2 sources indépendantes convergentes --
    // mon7up.fr (déc. 2026, mis à jour) situe le marché LeBonCoin/Vinted
    // actuel entre 1700-1900€ (état neuf/très bon état), cohérent avec la
    // médiane Flipdeal (nov. 2026) à 1700€ citée par le même article ;
    // confirmé côté neuf par la trajectoire LDLC (1749,95€ le 13/09 ->
    // 1849,95€ le 09/10 -> 2129,95€ le 09/11, kami-labs.fr) et d'autres
    // enseignes à 1799-2050€ début novembre, sans signe de baisse (stocks
    // toujours tendus, pénurie GDDR7). Le correctif du 12-05 s'appuyait sur
    // des comparateurs generalistes USD (resaleprices.com/jawa.gg) moins
    // fiables pour le marché FR que les données LeBonCoin directes
    // d'aujourd'hui. moyen relevé de 1250 à 1800€, min de 1100 à 1550€, max
    // de 1500 à 2050€.
    min: 1550,
    moyen: 1800,
    max: 2050,
    dateMaj: '2027-01-01',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.07,
    tier: 5,
  },
  {
    id: 'rtx-5090',
    nom: 'RTX 5090',
    marque: 'NVIDIA',
    vramGo: 32,
    // Recorrigé le 2026-10-16 : neuf LDLC passé de 5499€ (13/09) à
    // 6599,95-8499,95€ (09/10 et 12/10, 2 relevés materiel-gamer.com),
    // confirmé par Cowcotland (~5999,90€ sur la même période) -- hausse
    // neuf réelle liée à la pénurie GDDR/DRAM. Pas d'annonce occasion
    // directe trouvée (carte haut de gamme rare en revente) ; sanity-check
    // neufx0,7 ~ 4600-5950€ utilisé comme repère prudent plutôt que les
    // 8336€ proposés par eBay (non corroborés).
    //
    // Corrigé le 2026-11-11 : même pénurie GDDR7 que la RTX 5080 (voir
    // ci-dessus). Cowcotland : prix neuf qui a "quasi doublé en 12 mois",
    // +1000€ depuis le 26/06 (3799€ -> 4799€, >5000€ en Allemagne) ;
    // gpuprix.com (maj 22/10) situe le neuf le moins cher en France à
    // 6041€ ; fiches LDLC actuelles à 5899-6499€ -- le plafond actuel
    // (6000€) est déjà dépassé par le neuf le moins cher du marché.
    min: 5200,
    moyen: 5800,
    max: 6500,
    dateMaj: '2026-11-11',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.08,
    tier: 5,
  },
]

interface PriceOverride {
  min: number
  moyen: number
  max: number
  dateMaj: string
}

const gpuOverridesTyped = gpuOverrides as Record<string, PriceOverride>

// Composants ajoutés par l'agent quotidien (scripts/agent/) après preuves
// multiples ; un identifiant déjà présent dans BASE_GPUS l'emporte toujours.
const AGENT_GPUS = (addedGpus as unknown as GpuPricing[]).filter(
  (added) => !BASE_GPUS.some((base) => base.id === added.id),
)

export const GPUS: GpuPricing[] = [...BASE_GPUS, ...AGENT_GPUS].map((gpu) => {
  const override = gpuOverridesTyped[gpu.id]
  if (!override) return gpu
  return { ...gpu, min: override.min, moyen: override.moyen, max: override.max, dateMaj: override.dateMaj }
})
