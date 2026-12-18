import type { RamType } from '../types'

// La RAM/le stockage sont des composants commodités : plutôt qu'une fiche
// par (capacité × type), on modélise un tarif €/Go par type — ça couvre
// n'importe quelle capacité sans avoir à énumérer des combinaisons qui
// n'existent pas réellement (ex : 128 Go en DDR3). `floor` évite qu'une
// petite capacité tombe à un prix ridicule.
export interface RamTypePricing {
  prixParGo: number
  plancher: number
  faciliteRevente: number
  decoteAnciennete: number
}

export const RAM_TYPE_LABELS: Record<RamType, string> = {
  ddr3: 'DDR3',
  ddr4: 'DDR4',
  ddr5: 'DDR5',
}

// Recalibré le 2026-08-24 : il y a une pénurie mondiale de DRAM bien réelle
// et documentée depuis fin 2025 (Samsung/SK Hynix/Micron ont réorienté leur
// production vers la mémoire HBM pour l'IA), qui a fait grimper les prix de
// la RAM neuve ET occasion dans des proportions inédites -- confirmé par
// plusieurs sources presse tech (hardwarecooking.fr, topachat.com,
// omgpu.com, dropreference.com) : DDR5 x4 à x5 entre septembre 2025 et
// juillet 2026, DDR4 +50%+ sur la même période. Vérifié directement sur des
// annonces LeBonCoin occasion (pas juste le prix neuf) :
// - DDR4 16Go : ~55-90€ (desktop), soit ~4,7€/Go -- avant la pénurie
//   c'était plutôt ~1,6€/Go.
// - DDR5 16Go : ~115-280€ ; DDR5 32Go : ~270-480€ -- soit ~11€/Go dans les
//   deux cas, contre ~2,4€/Go avant la pénurie.
// Les analystes (Gartner, TrendForce) annoncent que la pénurie devrait durer
// au moins jusqu'en 2028 -- ces tarifs sont donc probablement encore amenés
// à bouger, à revérifier périodiquement plutôt que de les considérer figés.
//
// Re-vérifié le 2026-10-07 : la DDR4 reste stable (presse -- Cowcotland --
// évoque même "un peu de calme") mais la DDR5 continue de grimper (kits
// 32Go neufs à 450-600€ chez Materiel.net/Grosbill, TrendForce prévoit
// encore +10-15% sur la DRAM au T4 2026) -- ddr4 inchangé, ddr5 ajusté de
// 11 à 13€/Go.
//
// Re-vérifié le 2026-10-11 : la DDR4 a fini par décrocher elle aussi. Kit de
// référence Cowcotland DDR4 3200 CL16 32Go stable à 209,90€ depuis fin août ;
// confirmé indépendamment par Corsair Vengeance LPX 32Go à 209,99€
// (Amazon.fr/Dealabs) et par des kits premium Crucial/G.Skill 32Go à
// 258-268€ (comparateur-gamer.fr/PCcomponentes, PowerPlanet) -- soit
// ~6,5-8,4€/Go, bien au-dessus du prix implicite précédent (4,7€/Go =
// 150,40€ pour 32Go, un écart de +40 à +80% selon la source). ddr4 ajusté de
// 4,7 à 6,5€/Go (aligné sur le bas de la fourchette, cohérent avec la
// logique déjà utilisée pour la DDR5) ; ddr5 et SSD/NVMe inchangés (dans la
// tolérance au vu du marché observé ce jour).
//
// Corrigé le 2026-10-13 : le calibrage du 10-11 avait en fait utilisé le
// prix NEUF au Go (kits Cowcotland/Corsair/Crucial-GSkill) comme s'il
// s'agissait du prix OCCASION, sans appliquer de décote -- erreur de
// méthode. Revérifié sur 5 annonces LeBonCoin/eBay.fr indépendantes de
// barrettes/kits 16Go desktop occasion réelles : 30€, 39€, ~56€, 60€, ~65€
// (médiane ~56€, soit ~3,5-4€/Go), très loin des 104€ (6,5€/Go) actuels.
// ddr4 ramené à 4€/Go -- cohérent avec l'estimation d'origine du 08-24
// (~4,7€/Go), légèrement révisé à la baisse par les données les plus
// récentes.
//
// Corrigé le 2026-10-17 : la ddr5 souffrait du même bug neuf/occasion déjà
// corrigé pour la ddr4 le 10-13 (13€/Go venait des kits neufs 32Go à
// 450-600€ chez Materiel.net/Grosbill, jamais revérifié depuis contre
// l'occasion réelle). Revérifié sur plusieurs annonces LeBonCoin/eBay.fr de
// kits DDR5 32Go occasion : Crucial 290€, G.Skill Trident Z5 (équivalent
// 32Go) ~275€, Forgeon 2x16 6000 CL30 239€ (eBay.fr), fourchette de
// négociation 190-240€ rapportée sur Hardware.fr -- médiane ~265€, soit
// ~7€/Go une fois la décote bon-état/facilité (×1,177) retirée, contre
// 13€/Go actuels (+86% d'écart). ddr4/SSD/NVMe inchangés (dans la
// tolérance ou données insuffisantes pour trancher, voir storage.ts).
//
// Corrigé le 2026-10-25 : la pénurie DRAM s'est encore accélérée sur la
// DDR5 (neuf 32Go passé à ~639€ médiane chez comparateur-gamer.fr le
// 18/10/2026, +5%/mois, confirmé par hardwarecooking.fr -- "kit 32 Go à
// plus de 410€"). Revérifié sur l'occasion réelle : kit Crucial 32Go
// (2x16) DDR5 5600 SODIMM à 290€ (LeBonCoin), soit ~9€/Go, contre 7€/Go
// actuels (+29% d'écart, au-delà de la tolérance). ddr5 relevé à 8,5€/Go
// et le plancher à 65€ (légèrement sous les 9€/Go bruts observés, par
// prudence vu l'échantillon limité). ddr4 revérifié et toujours cohérent
// (~3,6€/Go observé sur 4 annonces LeBonCoin 16Go desktop, contre 4€/Go
// actuels, dans la tolérance) -- inchangé. SSD SATA revérifié, données
// insuffisantes pour trancher mais dans la fourchette plausible --
// inchangé (voir storage.ts pour NVMe, corrigé ce même jour).
//
// Corrigé le 2026-10-28 : la pénurie DRAM continue de pousser la DDR5 à la
// hausse. 2 sources convergentes : (1) annonces LeBonCoin directes -- kit
// 32Go Crucial SODIMM 290€ (9,1€/Go), kit 32Go DDR5-6600 "état neuf" 400€
// (12,5€/Go) ; (2) presse tech (Cowcotland/Overclocking.com/Grosbill,
// oct. 2026) -- kits 32Go neufs cités à 400-480€ (contre 120-140€ mi-2025),
// soit neuf×0,78 ≈ 9,75-11,7€/Go. ddr5 relevé de 8,5 à 11€/Go et le
// plancher de 65 à 80€ (confiance modérée -- échantillon LeBonCoin limité,
// prix demandés non confirmés vendus -- à reconfirmer dans 1-2 semaines).
// ddr4/SSD/NVMe revérifiés ce même jour, toujours cohérents avec le marché
// occasion réel malgré un écart de +44% à +57% signalé par un pipeline
// séparé qui confond prix neuf et occasion -- voir storage.ts, inchangés.
//
// Corrigé le 2026-11-09 (vérification quotidienne IA) : ddr4 revérifié, la
// base (4€/Go, soit 64€ pour 16Go) est tombée sous le marché occasion réel
// -- 3 sources convergentes ce jour : annonce LeBonCoin "RAM DDR4 16Go 2x8
// CL16" à 95€, offre Rakuten occasion (SO-DIMM 16Go) "dès 99,99€", et un
// retour de forum tech situant le 16Go occasion "souvent vers 80€" --
// médiane ~90-95€ (~5,6-5,9€/Go), +40-48% au-dessus de l'ancien tarif.
// ddr4 relevé à 5,5€/Go (prudence, légèrement sous la médiane observée) et
// le plancher de 25 à 35€. ddr5 revérifié (cote Flipdeal 32Go ~380€ le
// 21/10, soit ~11,9€/Go, explicitement qualifiée de "presque le prix du
// neuf" donc pas directement comparable à un prix particulier -- reste
// dans la tolérance du tarif actuel, signaux de marché contradictoires
// cette semaine) -- inchangé. ssd/nvme revérifiés (NVMe 1To occasion
// LeBonCoin ~70-100€ vs 95€ actuel, SSD SATA occasion ~90-100€ vs 115€
// actuel) -- dans la tolérance, inchangés. hdd non revérifié aujourd'hui
// (dernière vérification le 11-05, trop récente pour justifier une
// nouvelle recherche web).
export const RAM_TYPE_PRICING: Record<RamType, RamTypePricing> = {
  ddr3: {
    // Corrigé le 2026-11-17 (vérification quotidienne IA) : le pipeline eBay
    // a rejeté 3,1825€/Go (+254%) faute de recoupement, mais 4 relevés
    // marketplace indépendants du jour (Pixmania, Darty Marketplace, Rue du
    // Commerce, Fnac Marketplace -- barrettes reconditionnées/occasion 1 à
    // 4Go) montrent un €/Go implicite nettement au-dessus de l'ancien tarif
    // (~4,5-5,5€/Go sur 4Go, ~6,5-7€/Go sur 2Go, ~9-10,5€/Go sur 1Go -- ces
    // petits modules sont dominés par un effet de plancher/frais de port,
    // donc pas directement comparables à un prix par Go sur un module plus
    // gros, d'où une hausse prudente plutôt qu'un alignement complet sur ces
    // chiffres). Pas d'annonce LeBonCoin peer-to-peer directe trouvée ce
    // jour (marché de niche, volume faible) -- prixParGo relevé de 0,9 à
    // 1,3€/Go et le plancher de 6 à 8€, nettement sous les 3,18€/Go du
    // pipeline faute de confirmation indépendante sur un module de taille
    // courante (8Go), à revérifier si une annonce LeBonCoin directe apparaît.
    prixParGo: 1.3,
    plancher: 8,
    faciliteRevente: 0.3,
    decoteAnciennete: 0.75,
  },
  ddr4: {
    prixParGo: 5.5,
    plancher: 35,
    faciliteRevente: 0.75,
    decoteAnciennete: 1.0,
  },
  ddr5: {
    // Corrigé le 2026-12-18 (vérification quotidienne IA) : dernière
    // vérification du 10-28 (~51 jours), note explicite "à reconfirmer dans
    // 1-2 semaines". LeBonCoin kits 32Go DDR5-6000 occasion : majorité
    // 380-500€ (plusieurs annonces indépendantes), soit ~12-15,6€/Go.
    // Neuf (comparateur-gamer.fr) : médiane 32Go passée de 639€ (18/10) à
    // 700€ sur 30j (bas 450€) ; sanity check neuf×0,7 ≈ 490€ (15,3€/Go),
    // cohérent avec le haut de la fourchette occasion observée. TrendForce
    // prévoit encore +13-18% sur la DRAM PC au T4 2026. prixParGo relevé de
    // 11 à 13€/Go (prudent, sous la fourchette brute 12-15,6€/Go) et le
    // plancher de 80 à 90€.
    prixParGo: 13,
    plancher: 90,
    faciliteRevente: 0.85,
    decoteAnciennete: 1.1,
  },
}
