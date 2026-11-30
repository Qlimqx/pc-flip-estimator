import type { StorageType } from '../types'

export interface StorageTypePricing {
  prixParGo: number
  plancher: number
  faciliteRevente: number
  decoteAnciennete: number
}

export const STORAGE_TYPE_LABELS: Record<StorageType, string> = {
  hdd: 'HDD',
  ssd: 'SSD SATA',
  nvme: 'NVMe',
}

// Même logique que ram.ts : tarif €/Go par type de stockage plutôt qu'une
// fiche par capacité.
//
// SSD/NVMe recalibrés le 2026-08-24, même cause que la RAM : pénurie
// mondiale de mémoire flash NAND (pas seulement DRAM) depuis fin 2025,
// confirmée par plusieurs sources presse tech -- +115% sur le NVMe et +75%
// sur le SATA en un an (Kingston : +246% sur la NAND en 2025 seule).
// Vérifié directement sur des annonces LeBonCoin occasion :
// - NVMe 1To : ~80-200€ (majorité 90-150€), soit ~0,115€/Go contre
//   ~0,048€/Go avant la pénurie.
// - SSD SATA 512Go : ~40-90€, soit ~0,127€/Go contre ~0,035€/Go avant.
// Le HDD n'est PAS concerné (technologie mécanique, pas de mémoire flash),
// laissé inchangé. Comme pour la RAM, la pénurie NAND est annoncée pour
// durer jusqu'en 2028 selon les analystes -- ces tarifs sont à revérifier
// périodiquement.
//
// Re-vérifié le 2026-10-07 : la pénurie NAND s'est nettement aggravée
// (puce NAND TLC 1Tb passée de 4,80$ en juillet à 10,70$ en octobre selon
// tech-insider.org/hwbusters.com ; un cadre Kioxia déclare que "l'ère du
// SSD 1To bon marché est terminée" -- club386.com ; Sandisk a relevé ses
// prix jusqu'à 2,8x selon Tom's Hardware) -- ssd et nvme ajustés à la
// hausse en conséquence, hdd inchangé.
//
// Corrigé le 2026-10-14 : le calibrage du 10-07 avait, comme pour la DDR4
// le 10-11, utilisé quasiment le prix NEUF au Go (~0,155-0,17€/Go pendant
// la pénurie) comme tarif OCCASION, sans décote suffisante. Revérifié sur
// 10 annonces LeBonCoin indépendantes de SSD SATA 2.5" occasion (500Go à
// 2To, Crucial/Samsung/PNY) : médiane ~0,088€/Go, moyenne ~0,094€/Go --
// ssd ramené à 0,10€/Go (nvme non revérifié aujourd'hui, laissé inchangé).
//
// Corrigé le 2026-10-18 : nvme flaggé suspect le 10-17 (prix neuf proche ou
// inférieur au prix occasion calculé). Revérifié sur 5 annonces LeBonCoin/
// eBay.fr/eBay.de indépendantes de NVMe M.2 occasion 500Go-1To (Samsung
// PM981a 99,99€, WD SN570 ~95€, WD SN560 79,99€, Kingston 500Go 45€,
// Samsung 960 EVO 500Go 50€) : médiane ~0,095€/Go, contre 0,145€/Go actuel
// -- l'ancien tarif se retrouvait au niveau ou au-dessus des SSD NVMe NEUFS
// d'entrée de gamme actuels (Crucial E100 129,99€/1To, Netac NV3000
// ~108-115€/1To), confirmant l'anomalie. Les annonces occasion n'ont pas
// suivi la hausse de la pénurie NAND sur le neuf. nvme ramené à 0,095€/Go
// (ddr4/ddr5/ssd inchangés, re-sondés ce jour et toujours dans la
// tolérance).
//
// Corrigé le 2026-10-25 : le neuf mainstream a continué de grimper sous
// l'effet de la pénurie NAND (Samsung 990 EVO Plus 1To ~179€, Samsung 990
// 1To ~225€ -- comparateur-gamer.fr) pendant que nvme était resté figé au
// niveau du 10-18, se retrouvant sous le bas de gamme neuf actuel (Crucial
// P5 Plus 1To ~110€), ce qui est incohérent pour un tarif censé rester
// sous le neuf. Faute d'annonce LeBonCoin NVMe directe exploitable ce
// jour, extrapolation prudente via le ratio occasion/neuf observé sur la
// DDR5 (~65-70%) : nvme relevé à 0,11€/Go et le plancher à 45€ -- à
// confirmer par une recherche LeBonCoin directe au prochain cycle (confiance
// plus faible que d'habitude, pas de donnée occasion directe collectée ce
// jour). ddr4/ddr5/ssd : voir ram.ts, corrigé le même jour pour la ddr5.
//
// Corrigé le 2026-10-26 : le relevé du 10-25 (0,11€/Go, extrapolé par ratio
// DDR5 faute de donnée occasion directe) s'avère de nouveau trop haut --
// avec le plancher à 45€, un NVMe 1To "bon état" est estimé ~120-125€, soit
// au niveau ou au-dessus de plusieurs références neuves d'entrée de gamme
// actuelles (Netac NV3000 1To ~85€, Crucial P5 Plus 1To ~110€), la même
// anomalie "occasion >= neuf" déjà corrigée les 10-07/10-14/10-18. Faute de
// nouvelle annonce occasion directe ce jour non plus, retour prudent vers le
// dernier calibrage réellement basé sur des annonces concrètes (10-18) :
// nvme ramené à 0,095€/Go, plancher 40€.
//
// Corrigé le 2026-11-30 (vérification quotidienne IA) : le pipeline eBay a
// flaggé nvme (0,143€/Go mesuré, +51% vs base, "à vérifier") sans trancher.
// 3 sources neuf indépendantes confirment une hausse réelle depuis la
// dernière vérification (10-18/10-26) : Corsair MP600 Core XT 1To à
// 189,99€ (Amazon/Clubic, nov. 2026), Samsung 990 EVO Plus 1To à 239,95€
// (LDLC), prix de détail moyen NVMe Gen4 1To ~144$ mi-octobre + contrat NAND
// TLC 1To +123% en 6 mois (overclocking.com/Kioxia) -- la pénurie NAND
// documentée depuis fin 2025 s'est donc bien aggravée sur ce segment.
// neuf×0,7 sur ces repères implique ~96-168€/To occasion ; nvme relevé à
// 0,115€/Go (milieu prudent de cette fourchette, pas la mesure brute eBay
// non vérifiée) et le plancher de 40 à 45€. ddr3/ddr4/ddr5/hdd/ssd
// revérifiés ce même jour (dont le flag ssd +37% du pipeline) sans source
// occasion indépendante permettant de corroborer un changement -- inchangés.
//
// Corrigé le 2026-11-03 : hdd revérifié pour la première fois depuis le
// 08-24 -- pénurie spécifique au disque dur mécanique (rachat massif des
// capacités par les hyperscalers IA, distincte de la pénurie DRAM/NAND),
// documentée par plusieurs sources presse indépendantes (winbuzzer.com,
// tech4gamers.com, heise.de). 2 sources convergentes : (1) annonces
// LeBonCoin HDD 2To occasion ~50-90€ (soit ~0,025-0,045€/Go, déjà +39% au
//-dessus de l'ancien 0,018€/Go même au bas de la fourchette) ; (2) presse
// tech confirmant la hausse (+10 à +50% selon la source, T2-T3 2026). hdd
// relevé de 0,018 à 0,025€/Go (bas de la fourchette observée, prudence vu
// l'échantillon limité) et le plancher de 8 à 10€. ddr4/ddr5/ssd/nvme
// revérifiés ce même jour, dans la tolérance -- inchangés (voir ram.ts).
//
// Corrigé le 2026-11-05 : le pipeline eBay quotidien a remesuré 0,0413€/Go
// sur hdd (31 annonces -- rejeté par le pipeline car >60% au-dessus de la
// base, mais c'est la base qui était restée au bas de la fourchette déjà
// identifiée le 11-03) et 0,1572€/Go sur ssd (68 annonces) / 0,1444€/Go
// sur nvme (34 annonces, déjà appliqués en override par le pipeline --
// voir src/data/agent/storageOverrides.json, hors périmètre de cet agent).
// Recoupement neuf indépendant (comparateur-gamer.fr) : SSD SATA 1To le
// moins cher à 133€ (0,133€/Go), médian 240€ ; NVMe 1To mainstream
// 107-180€ selon modèle (0,107-0,18€/Go). hdd relevé à 0,035€/Go (milieu
// de la fourchette 0,025-0,045€/Go déjà identifiée le 11-03, cohérent avec
// la remesure du jour) et plancher 10 -> 12€. ssd relevé à 0,115€/Go
// (plancher 35 -> 38€), en restant prudemment sous le SSD SATA neuf
// d'entrée de gamme le moins cher actuel (0,133€/Go) pour éviter le piège
// "occasion >= neuf" déjà corrigé plusieurs fois dans ce fichier. nvme
// laissé inchangé : la mesure du pipeline (0,1444€/Go) dépasserait le NVMe
// neuf d'entrée de gamme actuel (Netac NV3000/Crucial P5 Plus
// ~0,107-0,11€/Go), signe probable du même biais que les corrections du
// 10-18/10-26 -- pas de donnée occasion directe LeBonCoin trouvée ce jour
// pour trancher, à revérifier au prochain cycle.
export const STORAGE_TYPE_PRICING: Record<StorageType, StorageTypePricing> = {
  hdd: {
    prixParGo: 0.035,
    plancher: 12,
    faciliteRevente: 0.35,
    decoteAnciennete: 0.85,
  },
  ssd: {
    prixParGo: 0.115,
    plancher: 38,
    faciliteRevente: 0.7,
    decoteAnciennete: 1.0,
  },
  nvme: {
    prixParGo: 0.115,
    plancher: 45,
    faciliteRevente: 0.8,
    decoteAnciennete: 1.05,
  },
}
