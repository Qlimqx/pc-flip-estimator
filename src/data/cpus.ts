import type { CpuPricing } from '../types'
import cpuOverrides from './priceOverrides/cpuOverrides.json'
import addedCpus from './agent/addedCpus.json'

// Prix recalibrés le 2026-08-24/25 sur la base de recherches réelles
// (annonces LeBonCoin) sur plusieurs modèles repères : i5-10400F (~55-80€
// seul, médiane ~65€, puis recalibré ~106€ en moyennant avec Amazon
// occasion marketplace -- voir plus bas), Ryzen 5 5600 (~99-120€ seul),
// i7-9700K (~90-150€ seul), Ryzen 7 5800X (~160-250€, médiane ~195€),
// i7-13700K (~370-550€, médiane ~400€). Les modèles non vérifiés
// individuellement sont positionnés par interpolation relative (génération
// + tier de perf) entre ces repères — à ajuster via le mode manuel si un
// modèle précis s'écarte du marché réel.
//
// i5-10400F recalibré une seconde fois : Amazon.fr vend cette référence en
// "D'occasion" (marketplace tiers, garanti, état "Très bon") à 146,66€ --
// bien au-dessus du LeBonCoin particulier-à-particulier (~65€). Vérifié
// qu'il ne s'agit pas d'un prix neuf : la mention "D'occasion" et le
// vendeur tiers (CredTech-EU) sont explicites sur la fiche produit. Le prix
// stocké est la moyenne des deux marchés (~106€) -- mais ce grand écart
// neuf/occasion pro vs occasion particulier ne se généralise PAS forcément
// à tous les composants (voir gpus.ts). Les autres entrées restent
// calibrées sur LeBonCoin seul en attendant une vérification composant par
// composant.
//
// Base élargie le 2026-08-25 pour couvrir la quasi-totalité des CPU grand
// public desktop de 2011 à aujourd'hui (Sandy Bridge/Bulldozer -> Arrow
// Lake/Zen 5), pas seulement les modèles les plus courants -- les entrées
// très anciennes (2011-2015) ont une valeur résiduelle faible et volatile,
// à corriger en priorité via le mode manuel si une annonce réelle diverge.
//
// tier va de 1 (entrée de gamme / très ancien) à 5 (haut de gamme récent),
// utilisé uniquement pour le bonus de config équilibrée.
//
// BASE_CPUS est la donnée de référence écrite/vérifiée à la main (voir
// commentaires ci-dessus). priceOverrides/cpuOverrides.json est généré
// automatiquement chaque nuit par scripts/update-prices.mjs (API eBay
// Browse, voir ce script pour la méthodologie et les garde-fous
// anti-aberration) et vient rafraîchir min/moyen/max/dateMaj sans toucher
// au reste de la fiche (marque, socket, tier...). CPUS est ce qui est
// réellement utilisé par l'appli -- BASE_CPUS n'est jamais importé
// ailleurs.
const BASE_CPUS: CpuPricing[] = [
  // --- Sandy Bridge / Ivy Bridge / Bulldozer-Piledriver (2011-2013) ---
  {
    id: 'i5-2500k',
    nom: 'Intel Core i5-2500K',
    marque: 'Intel',
    socket: 'LGA1155',
    // Corrigé le 2026-11-19 (vérification quotidienne IA) : base figée depuis
    // le 08-25 (moyen 12€), ne couvrait que le bas d'une distribution en
    // réalité bimodale. eBay.de particuliers usés sans boîte : 7/9/9.5€ (bas
    // de fourchette, cohérent avec l'ancien). Mais 2 sources indépendantes
    // situent un haut de fourchette net : LeBonCoin (CPU + boîte + ventirad
    // d'origine, "très bon état", 30€) et eBay.de vendeurs pro
    // testés/garantis (~54-59€, exclu du haut car non comparable à une vente
    // particulier). Fourchette élargie pour refléter les deux pôles réels
    // (nu/usé vs boîte complète) ; la mesure eBay rejetée par le pipeline
    // (21.5€) tombe justement entre les deux, cohérente avec cette révision.
    min: 8,
    moyen: 18,
    max: 30,
    dateMaj: '2026-11-19',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.65,
    tier: 1,
  },
  {
    id: 'i7-2600k',
    nom: 'Intel Core i7-2600K',
    marque: 'Intel',
    socket: 'LGA1155',
    // Corrigé le 2026-12-06 (vérification quotidienne IA, priorité 1 --
    // présent dans les "Rejetés" eBay du jour, écart proposé +572%
    // clairement aberrant pour un CPU de 2011, pipeline a bien fait de
    // rejeter). Revérifié directement : 3 sources eBay indépendantes
    // convergent au-dessus de l'ancienne fourchette -- vente conclue
    // Irlande 35$ (~32€), catégorie eBay US "77 sold" ~19$+15$ port
    // (~31€ livré), "54 sold" à 23,97$ (~22€), fourchette affichée
    // ~21-38$ (~19-35€). Ancien moyen (18€) restait sous ce marché
    // réel. min/moyen/max relevés avec prudence (en dessous de la
    // médiane brute, échantillon US avec port inclus, marché FR
    // probablement un peu sous ces repères).
    min: 14,
    moyen: 22,
    max: 30,
    dateMaj: '2026-12-06',
    faciliteRevente: 0.22,
    decoteAnciennete: 0.66,
    tier: 1,
  },
  {
    id: 'fx-6300',
    nom: 'AMD FX-6300',
    marque: 'AMD',
    socket: 'AM3+',
    // Corrigé le 2026-11-06 : 3 annonces LeBonCoin indépendantes pour le CPU
    // seul (20€, 30€ "6 cœurs socket AM3+", 35€ "Black Edition") convergent
    // au-dessus de l'ancien moyen (22€). Pas de prix neuf (discontinué).
    min: 18,
    moyen: 27,
    max: 35,
    dateMaj: '2026-11-06',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.72,
    tier: 1,
  },
  {
    id: 'i5-3570k',
    nom: 'Intel Core i5-3570K',
    marque: 'Intel',
    socket: 'LGA1155',
    min: 20,
    moyen: 30,
    max: 45,
    dateMaj: '2026-10-24',
    faciliteRevente: 0.22,
    decoteAnciennete: 0.68,
    tier: 1,
  },
  {
    id: 'fx-8320',
    nom: 'AMD FX-8320',
    marque: 'AMD',
    socket: 'AM3+',
    min: 8,
    moyen: 13,
    max: 18,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.73,
    tier: 1,
  },
  {
    id: 'i7-3770k',
    nom: 'Intel Core i7-3770K',
    marque: 'Intel',
    socket: 'LGA1155',
    min: 35,
    moyen: 48,
    max: 60,
    dateMaj: '2026-10-24',
    faciliteRevente: 0.25,
    decoteAnciennete: 0.7,
    tier: 1,
  },
  {
    id: 'fx-9590',
    nom: 'AMD FX-9590',
    marque: 'AMD',
    socket: 'AM3+',
    min: 10,
    moyen: 15,
    max: 21,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.18,
    decoteAnciennete: 0.72,
    tier: 1,
  },

  // --- Ère DDR3 (2013-2015), forte décote : plateforme obsolète ---
  {
    id: 'i5-4460',
    nom: 'Intel Core i5-4460',
    marque: 'Intel',
    socket: 'LGA1150',
    min: 13,
    moyen: 20,
    max: 28,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.8,
    tier: 1,
  },
  {
    id: 'i5-4590',
    nom: 'Intel Core i5-4590',
    marque: 'Intel',
    socket: 'LGA1150',
    min: 35,
    moyen: 50,
    max: 65,
    dateMaj: '2026-10-23',
    faciliteRevente: 0.3,
    decoteAnciennete: 0.8,
    tier: 1,
  },
  {
    id: 'fx-8350',
    nom: 'AMD FX-8350',
    marque: 'AMD',
    socket: 'AM3+',
    min: 28,
    moyen: 40,
    max: 55,
    dateMaj: '2026-10-14',
    faciliteRevente: 0.2,
    decoteAnciennete: 0.75,
    tier: 1,
  },
  {
    id: 'i7-4770k',
    nom: 'Intel Core i7-4770K',
    marque: 'Intel',
    socket: 'LGA1150',
    min: 42,
    moyen: 48,
    max: 60,
    dateMaj: '2026-10-23',
    faciliteRevente: 0.32,
    decoteAnciennete: 0.8,
    tier: 2,
  },
  {
    id: 'i7-4790k',
    nom: 'Intel Core i7-4790K',
    marque: 'Intel',
    socket: 'LGA1150',
    // Corrigé le 2026-11-15 : 3 sources indépendantes et contemporaines
    // (Rakuten France occasion ~95-140€, eBay.de occasion ~50-79€, TechSpot
    // tracker ~90€ médian) convergent au-dessus de l'ancienne moyenne (58€)
    // -- le 4790K reste recherché comme meilleur CPU mainstream DDR3.
    min: 40,
    moyen: 75,
    max: 115,
    dateMaj: '2026-11-15',
    faciliteRevente: 0.35,
    decoteAnciennete: 0.8,
    tier: 2,
  },

  // --- Ère DDR4 entrée/milieu de gamme (2015-2019) ---
  {
    id: 'i5-6500',
    nom: 'Intel Core i5-6500',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 20,
    moyen: 29,
    max: 38,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.4,
    decoteAnciennete: 0.85,
    tier: 1,
  },
  {
    id: 'i5-6600k',
    nom: 'Intel Core i5-6600K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 25,
    moyen: 33,
    max: 43,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.4,
    decoteAnciennete: 0.85,
    tier: 2,
  },
  {
    id: 'ryzen-3-1300x',
    nom: 'AMD Ryzen 3 1300X',
    marque: 'AMD',
    socket: 'AM4',
    min: 18,
    moyen: 25,
    max: 32,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.45,
    decoteAnciennete: 0.85,
    tier: 1,
  },
  {
    id: 'ryzen-5-1600',
    nom: 'AMD Ryzen 5 1600',
    marque: 'AMD',
    socket: 'AM4',
    min: 25,
    moyen: 33,
    max: 42,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.87,
    tier: 2,
  },
  {
    id: 'ryzen-5-2600',
    nom: 'AMD Ryzen 5 2600',
    marque: 'AMD',
    socket: 'AM4',
    min: 35,
    moyen: 46,
    max: 57,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'ryzen-5-2600x',
    nom: 'AMD Ryzen 5 2600X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-19 (vérification quotidienne IA) : base figée
    // depuis le 08-25, le pipeline eBay a rejeté 90€ (+24.21% vs override
    // 72.46€, jamais confronté à la base elle-même). 2 sources indépendantes
    // du CPU seul : LeBonCoin (annonce "parfait état" 40€), eBay.fr (annonce
    // occasion ~43.27€). min ramené de 42 à 38€, moyen de 52 à 48€, max
    // inchangé (63 -> 60, écart mineur, dans la tolérance).
    min: 38,
    moyen: 48,
    max: 60,
    dateMaj: '2026-12-19',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'i5-7500',
    nom: 'Intel Core i5-7500',
    marque: 'Intel',
    socket: 'LGA1151',
    // Corrigé le 2026-11-25 (vérification quotidienne IA) : base figée
    // depuis le 08-25, jamais réévaluée. 6 annonces LeBonCoin indépendantes
    // du CPU seul (30/35/40/49/50/60€, médiane ~42-45€) corroborées par
    // l'override eBay (42.18€, dateMaj 11-23, échantillon solide de 14
    // annonces filtrées sur 30 brutes) -- 2 sources convergentes, +27%
    // au-dessus de l'ancien moyen (33€).
    min: 30,
    moyen: 40,
    max: 50,
    dateMaj: '2026-11-25',
    faciliteRevente: 0.42,
    decoteAnciennete: 0.86,
    tier: 2,
  },
  {
    id: 'i5-7600k',
    nom: 'Intel Core i5-7600K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 30,
    moyen: 40,
    max: 50,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.42,
    decoteAnciennete: 0.86,
    tier: 2,
  },
  {
    id: 'ryzen-7-1700',
    nom: 'AMD Ryzen 7 1700',
    marque: 'AMD',
    socket: 'AM4',
    min: 35,
    moyen: 45,
    max: 56,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'ryzen-7-1800x',
    nom: 'AMD Ryzen 7 1800X',
    marque: 'AMD',
    socket: 'AM4',
    min: 42,
    moyen: 55,
    max: 68,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.48,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'i7-6700k',
    nom: 'Intel Core i7-6700K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 42,
    moyen: 58,
    max: 78,
    dateMaj: '2026-10-10',
    faciliteRevente: 0.45,
    decoteAnciennete: 0.86,
    tier: 2,
  },
  {
    id: 'i3-10100f',
    nom: 'Intel Core i3-10100F',
    marque: 'Intel',
    socket: 'LGA1200',
    // Corrigé le 2026-12-09 (vérification quotidienne IA, priorité 1 --
    // jamais réévalué individuellement depuis le 08-24). Cluster eBay.de/
    // eBay.com convergent CPU seul (~34-35€ et ~59€ ventes conclues,
    // ~67€ une annonce conclue plus haute) + Rakuten occasion "dès 40€" --
    // médiane estimée ~45-55€, au-dessus de l'ancien moyen (42€). Sanity
    // check : neuf résiduel ~79-89€ (comparateur-gamer.fr) × 0.7 ≈ 55-62€,
    // cohérent avec le haut de ce cluster.
    min: 36,
    moyen: 50,
    max: 62,
    dateMaj: '2026-12-09',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.9,
    tier: 1,
  },
  {
    id: 'ryzen-3-3200g',
    nom: 'AMD Ryzen 3 3200G',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-24 (vérification quotidienne IA) : encore vendu
    // neuf 70-84€ fin 2026, le sanity check neuf×0,7 (~49-59€) dépasse déjà
    // l'ancien max (48€) -- base légèrement sous-évaluée.
    min: 32,
    moyen: 42,
    max: 54,
    dateMaj: '2026-12-24',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 1,
  },
  {
    id: 'ryzen-3-3100',
    nom: 'AMD Ryzen 3 3100',
    marque: 'AMD',
    socket: 'AM4',
    min: 28,
    moyen: 35,
    max: 44,
    dateMaj: '2026-10-07',
    faciliteRevente: 0.58,
    decoteAnciennete: 0.92,
    tier: 1,
  },
  {
    id: 'ryzen-3-3300x',
    nom: 'AMD Ryzen 3 3300X',
    marque: 'AMD',
    socket: 'AM4',
    min: 38,
    moyen: 48,
    max: 58,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.6,
    decoteAnciennete: 0.92,
    tier: 1,
  },
  {
    id: 'ryzen-7-2700',
    nom: 'AMD Ryzen 7 2700',
    marque: 'AMD',
    socket: 'AM4',
    min: 48,
    moyen: 60,
    max: 73,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'ryzen-7-2700x',
    nom: 'AMD Ryzen 7 2700X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-15 (vérification quotidienne IA) : pipeline eBay
    // rejeté (+127%, prix demandé non fiable), mais recherche web réelle
    // confirme une hausse modérée et bien réelle -- 3 annonces LeBonCoin
    // directes du CPU seul (50€ "très bon état" ; 70€ avec ventirad Wraith
    // Prism ; 80€ état "neuf"), Rakuten occasion dès 75€, et tendance macro
    // documentée (notebookcheck.com/techradar.com) de hausse des CPU AM4
    // d'occasion en 2026 (pénurie DDR5 qui pousse vers les plateformes
    // DDR4). min/moyen/max relevés de 32/48/62 à 35/58/80.
    min: 35,
    moyen: 58,
    max: 80,
    dateMaj: '2026-12-15',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'i5-9400f',
    nom: 'Intel Core i5-9400F',
    marque: 'Intel',
    socket: 'LGA1151',
    // Corrigé le 2026-11-08 : base figée depuis le 08-24, légèrement
    // surestimée. LeBonCoin (CPU seul, 4 annonces indépendantes 30/35/40/
    // 55€, moyenne ~40€) + Vinted (vendu 30,96€) + eBay (~45€) situent le
    // marché réel sous l'ancien moyen (53€).
    min: 35,
    moyen: 45,
    max: 58,
    dateMaj: '2026-11-08',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'i3-8100',
    nom: 'Intel Core i3-8100',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 22,
    moyen: 28,
    max: 36,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.4,
    decoteAnciennete: 0.85,
    tier: 1,
  },
  {
    id: 'i3-9100f',
    nom: 'Intel Core i3-9100F',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 25,
    moyen: 32,
    max: 40,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.42,
    decoteAnciennete: 0.87,
    tier: 1,
  },
  {
    id: 'i5-8400',
    nom: 'Intel Core i5-8400',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 38,
    moyen: 48,
    max: 58,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'i5-8600k',
    nom: 'Intel Core i5-8600K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 45,
    moyen: 57,
    max: 70,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.48,
    decoteAnciennete: 0.88,
    tier: 2,
  },
  {
    id: 'i5-10400f',
    nom: 'Intel Core i5-10400F',
    marque: 'Intel',
    socket: 'LGA1200',
    // Recorrigé le 2026-10-16 : 4 annonces LeBonCoin CPU seul (40/60/70/95€,
    // moyenne ~65€) + sanity-check neuf (Materiel.net/DropReference ~110-
    // 126€) x0,7 ~ 77-88€, cohérents entre eux -- l'ancienne valeur (106€)
    // surpondérait le marketplace Amazon pro (146,66€, hors norme occasion
    // particulier) au détriment de LeBonCoin.
    // Léger ajustement le 2026-10-23 : neuf actuel Grosbill (tray) 102-105€
    // + agrégateur occasion FR ~89€, impliquant une occasion plutôt vers
    // 71-75€ qu'avant.
    min: 55,
    moyen: 75,
    max: 95,
    dateMaj: '2026-10-23',
    faciliteRevente: 0.6,
    decoteAnciennete: 0.92,
    tier: 2,
  },
  {
    id: 'i7-8700',
    nom: 'Intel Core i7-8700',
    marque: 'Intel',
    socket: 'LGA1151',
    // Corrigé le 2026-12-16 (vérification quotidienne IA) : base jamais
    // réévaluée individuellement depuis le 08-25, déjà signalée "cas
    // limite" le 12-15 mais laissée inchangée par prudence. 3 sources
    // marketplace indépendantes convergent nettement au-dessus de
    // l'ancien moyen (68€, +29%) : Rakuten occasion "dès 92,99€", vente
    // eBay.fr testée ~87€, Amazon occasion (vendeur tiers) 125,95€
    // (pondéré à la baisse, prix premium). Valeur alignée sur l'override
    // eBay déjà actif (73.5/88.88/124.28, dateMaj 11-04) qui s'avère
    // correct au vu de cette recherche indépendante.
    min: 70,
    moyen: 88,
    max: 108,
    dateMaj: '2026-12-16',
    faciliteRevente: 0.45,
    decoteAnciennete: 0.87,
    tier: 3,
  },
  {
    id: 'i7-8700k',
    nom: 'Intel Core i7-8700K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 90,
    moyen: 115,
    max: 140,
    dateMaj: '2026-10-22',
    faciliteRevente: 0.48,
    decoteAnciennete: 0.88,
    tier: 3,
  },
  {
    id: 'ryzen-5-3600x',
    nom: 'AMD Ryzen 5 3600X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-21 : annonce Vinted "très bon état" à 80€, cohérente
    // avec la même dynamique de hausse AM4/DDR4 que le 3600 (demande
    // soutenue par la pénurie DDR5, presse convergente).
    //
    // Corrigé le 2026-12-24 (vérification quotidienne IA) : revérifié 3
    // jours plus tard -- annonce LeBonCoin concrète à 75€ et ventes eBay
    // conclues convergentes 40-82€, nettement sous le moyen/max actuels.
    // Léger retour en arrière par rapport au 12-21, confiance modérée
    // (échantillon limité).
    min: 50,
    moyen: 68,
    max: 88,
    dateMaj: '2026-12-24',
    faciliteRevente: 0.72,
    decoteAnciennete: 0.95,
    tier: 2,
  },
  {
    id: 'i5-11400f',
    nom: 'Intel Core i5-11400F',
    marque: 'Intel',
    socket: 'LGA1200',
    min: 62,
    moyen: 76,
    max: 90,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.68,
    decoteAnciennete: 0.95,
    tier: 2,
  },
  {
    id: 'i5-9600k',
    nom: 'Intel Core i5-9600K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 55,
    moyen: 68,
    max: 82,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.9,
    tier: 2,
  },
  {
    id: 'i7-9700k',
    nom: 'Intel Core i7-9700K',
    marque: 'Intel',
    socket: 'LGA1151',
    min: 130,
    moyen: 165,
    max: 200,
    dateMaj: '2026-12-17',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.88,
    tier: 3,
  },
  {
    id: 'i9-9900k',
    nom: 'Intel Core i9-9900K',
    marque: 'Intel',
    socket: 'LGA1151',
    // Corrigé le 2026-11-07 : base figée depuis le 10-08 à 205€, restée
    // sous le marché -- 3 sources FR convergentes (LeBonCoin, annonce
    // mon7up.fr datée du 25/10/2026, Rakuten occasion) situent le
    // processeur seul autour de 220-280€ (~250€ en médiane), nettement
    // sous l'override actuel (319.99€, appliqué le 11-04 et flaggé "à
    // vérifier") et très loin du rejet eBay du jour (380.76€, probablement
    // bundle/vendeur pro).
    min: 210,
    moyen: 250,
    max: 290,
    dateMaj: '2026-11-07',
    faciliteRevente: 0.5,
    decoteAnciennete: 0.9,
    tier: 3,
  },
  {
    id: 'i5-10600k',
    nom: 'Intel Core i5-10600K',
    marque: 'Intel',
    socket: 'LGA1200',
    // Recorrigé le 2026-10-16 : annonces LeBonCoin CPU seul convergentes
    // (75/75/90/90/120€) + eBay.fr pro (~82€), moyenne occasion observée
    // ~95-100€ contre 125€ en base -- le plafond de 150€ ne correspond à
    // aucune annonce réelle (hors blister neuf, hors norme occasion).
    min: 75,
    moyen: 100,
    max: 130,
    dateMaj: '2026-10-16',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.92,
    tier: 3,
  },
  {
    id: 'ryzen-5-4600g',
    nom: 'AMD Ryzen 5 4600G',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-24 (vérification quotidienne IA) : se positionne
    // entre le Ryzen 5 4500 (occasion 65-70€) et le 5600G (occasion ~120€)
    // sur le marché FR/DE (eBay.de ~103€) -- l'ancienne moyenne (72€) était
    // légèrement basse par rapport à ces repères voisins.
    min: 62,
    moyen: 80,
    max: 98,
    dateMaj: '2026-12-24',
    faciliteRevente: 0.6,
    decoteAnciennete: 0.95,
    tier: 2,
  },
  {
    id: 'i7-10700kf',
    nom: 'Intel Core i7-10700KF',
    marque: 'Intel',
    socket: 'LGA1200',
    // Corrigé le 2026-11-08 : incohérence interne détectée -- le KF (sans
    // iGPU) était coté plus cher que le K (avec iGPU, moyen 140€). eBay.de
    // (vente conclue ~140€, annonce en cours ~120€) confirme un marché
    // réel sous l'ancienne base, désormais aligné juste sous le K.
    min: 110,
    moyen: 135,
    max: 165,
    dateMaj: '2026-11-08',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.93,
    tier: 3,
  },
  {
    id: 'i7-10700k',
    nom: 'Intel Core i7-10700K',
    marque: 'Intel',
    socket: 'LGA1200',
    // Corrigé le 2026-12-24 (vérification quotidienne IA) : 3 sources
    // indépendantes convergent vers 160-215€ (eBay.de vendu 179€, Rakuten FR
    // "dès" 214,99€, autres annonces eBay.de 159,90-189€), nettement
    // au-dessus de l'ancien moyen (140€, non revérifié depuis le 10-08).
    min: 140,
    moyen: 175,
    max: 210,
    dateMaj: '2026-12-24',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.93,
    tier: 3,
  },
  {
    id: 'i9-10900k',
    nom: 'Intel Core i9-10900K',
    marque: 'Intel',
    socket: 'LGA1200',
    min: 190,
    moyen: 225,
    max: 260,
    dateMaj: '2026-10-08',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.93,
    tier: 3,
  },

  // --- Ère DDR4 milieu/haut de gamme récente (2019-2022), Ryzen très recherchés ---
  {
    id: 'ryzen-5-3600',
    nom: 'AMD Ryzen 5 3600',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-21 : annonces LeBonCoin directes à 75€ et 100€
    // (convergentes avec le prix eBay 97,92€ rejeté à tort comme aberrant),
    // corroborées par la presse (Notebookcheck, TechRadar, PCGamer,
    // TechSpot, Heise) sur la hausse des CPU AM4/DDR4 fin 2026 (demande
    // reportée depuis la pénurie DDR5).
    min: 50,
    moyen: 78,
    max: 100,
    dateMaj: '2026-12-21',
    faciliteRevente: 0.75,
    decoteAnciennete: 0.95,
    tier: 2,
  },
  {
    id: 'ryzen-7-3700x',
    nom: 'AMD Ryzen 7 3700X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-11-29 (vérification quotidienne IA) : jamais réévalué
    // individuellement depuis la création de la base (08-24). LeBonCoin CPU
    // seul : 80€ (Paris), 100€ (avec ventirad) ; eBay ventes conclues
    // ~61-80€. Sanity check neuf résiduel (Cdiscount 146,99€/Amazon 156,48€)
    // x0,7 ≈ 103-110€, incompatible avec l'ancien moyen (115€, au-dessus du
    // neuf x0,7). Incohérence interne corrigée au passage : le Ryzen 7 3800X
    // (tier supérieur) avait déjà été recorrigé le 2026-11-25 à
    // [65,85,110], plus bas que ce 3700X (tier inférieur) -- désormais
    // réaligné juste au-dessus.
    min: 70,
    moyen: 90,
    max: 115,
    dateMaj: '2026-11-29',
    faciliteRevente: 0.7,
    decoteAnciennete: 0.95,
    tier: 3,
  },
  {
    id: 'ryzen-7-3800x',
    nom: 'AMD Ryzen 7 3800X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-11-25 (vérification quotidienne IA) : base jamais
    // réévaluée individuellement depuis le 10-24. Aucune annonce LeBonCoin
    // "CPU seul" exploitable trouvée (que des PC complets) ; 2 ventes
    // eBay.de conclues et testées convergent à ~78€ et ~79€, sous l'ancien
    // moyen (98€, -13%). L'override eBay rejeté (182.7€) reposait sur un
    // échantillon non filtré de 5 annonces brutes, jugé peu fiable.
    min: 65,
    moyen: 85,
    max: 110,
    dateMaj: '2026-11-25',
    faciliteRevente: 0.68,
    decoteAnciennete: 0.95,
    tier: 3,
  },
  {
    id: 'ryzen-9-3900x',
    nom: 'AMD Ryzen 9 3900X',
    marque: 'AMD',
    socket: 'AM4',
    min: 148,
    moyen: 172,
    max: 198,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.65,
    decoteAnciennete: 0.97,
    tier: 4,
  },
  {
    id: 'ryzen-9-3950x',
    nom: 'AMD Ryzen 9 3950X',
    marque: 'AMD',
    socket: 'AM4',
    min: 182,
    moyen: 212,
    max: 242,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.6,
    decoteAnciennete: 0.97,
    tier: 4,
  },
  {
    id: 'ryzen-5-5500',
    nom: 'AMD Ryzen 5 5500',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-11-08 : fourchette intenable -- le CPU est encore
    // vendu neuf entre 75€ et 100€ (Amazon.fr 84,90€, PCComponentes
    // 75,38€, TopAchat 99,99€ avec ventirad), donc l'occasion ne peut pas
    // coûter autant voire plus cher. Vente LeBonCoin conclue à 70€
    // (très bon état) confirme la baisse.
    min: 55,
    moyen: 68,
    max: 80,
    dateMaj: '2026-11-08',
    faciliteRevente: 0.78,
    decoteAnciennete: 0.98,
    tier: 3,
  },
  {
    id: 'ryzen-5-5600',
    nom: 'AMD Ryzen 5 5600',
    marque: 'AMD',
    socket: 'AM4',
    min: 72,
    moyen: 85,
    max: 100,
    dateMaj: '2026-10-25',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.0,
    tier: 3,
  },
  {
    id: 'ryzen-5-5600g',
    nom: 'AMD Ryzen 5 5600G',
    marque: 'AMD',
    socket: 'AM4',
    min: 100,
    moyen: 120,
    max: 145,
    dateMaj: '2026-10-08',
    faciliteRevente: 0.7,
    decoteAnciennete: 0.98,
    tier: 3,
  },
  {
    id: 'ryzen-5-5600x',
    nom: 'AMD Ryzen 5 5600X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-11-29 (vérification quotidienne IA) : jamais réévalué
    // individuellement depuis la création de la base (08-24). 3 annonces
    // LeBonCoin indépendantes pour le CPU seul : 120€, 150€, 180€ (médiane
    // ~150€, +25% vs ancien moyen 120€, hors tolérance). Neuf résiduel
    // (PCComponentes 156,75€) x0,7 ≈ 109€, cohérent avec le bas de la
    // nouvelle fourchette.
    min: 105,
    moyen: 130,
    max: 155,
    dateMaj: '2026-11-29',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.0,
    tier: 3,
  },
  {
    id: 'ryzen-7-5700x',
    nom: 'AMD Ryzen 7 5700X',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-10-26 : flagué "borderline" les 2026-10-23/25 (cluster
    // eBay.de 10-17% sous la base). Confirmé aujourd'hui : neuf actuel
    // Materiel.net 219,95€ / Boulanger 189,99€ (x0,7 ~133-154€) + cluster
    // eBay.de occasion 107-146€, convergents sous l'ancienne base.
    min: 110,
    moyen: 130,
    max: 155,
    dateMaj: '2026-10-26',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.0,
    tier: 3,
  },
  {
    id: 'i5-11600k',
    nom: 'Intel Core i5-11600K',
    marque: 'Intel',
    socket: 'LGA1200',
    min: 88,
    moyen: 108,
    max: 128,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.6,
    decoteAnciennete: 0.97,
    tier: 3,
  },
  {
    id: 'i5-12400f',
    nom: 'Intel Core i5-12400F',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 115,
    moyen: 135,
    max: 155,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.0,
    tier: 3,
  },
  {
    id: 'i9-11900k',
    nom: 'Intel Core i9-11900K',
    marque: 'Intel',
    socket: 'LGA1200',
    // Corrigé le 2026-11-14 : 4 annonces Leboncoin indépendantes (CPU seul)
    // à 220/250/290/310€ (médiane ~265€), neuf devenu rare (~449-473€ chez
    // IgorsLab.de/Ledenicheur), nettement au-dessus de l'ancienne base
    // (vérifiée le 08-25).
    min: 190,
    moyen: 220,
    max: 255,
    dateMaj: '2026-11-14',
    faciliteRevente: 0.55,
    decoteAnciennete: 0.95,
    tier: 4,
  },
  {
    id: 'ryzen-9-5900x',
    nom: 'AMD Ryzen 9 5900X',
    marque: 'AMD',
    socket: 'AM4',
    min: 245,
    moyen: 280,
    max: 315,
    dateMaj: '2026-10-08',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'ryzen-7-5800x',
    nom: 'AMD Ryzen 7 5800X',
    // Corrigé le 2026-10-18 : 4 annonces LeBonCoin CPU seul indépendantes
    // (150€ neuf, 180€ bon état, 160€ bon état, 140€ très bon état, moyenne
    // ~157€), corroborées par le prix neuf actuel (~218-233€ Amazon/
    // Alternate/Cdiscount) x0,7 ≈154-163€. L'ancienne moyenne de 195€
    // (vérifiée le 08-25) était ~19% au-dessus du marché actuel.
    marque: 'AMD',
    socket: 'AM4',
    min: 140,
    moyen: 160,
    max: 185,
    dateMaj: '2026-10-18',
    faciliteRevente: 0.85,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'ryzen-7-5800x3d',
    nom: 'AMD Ryzen 7 5800X3D',
    marque: 'AMD',
    socket: 'AM4',
    // Corrigé le 2026-12-16 (vérification quotidienne IA) : base jamais
    // réévaluée individuellement depuis le 10-25. 2 sources indépendantes
    // confirment une vraie hausse documentée, pas du bruit pipeline --
    // Tom's Hardware ("legacy Ryzen 7 5800X3D chips now sell for up to
    // $800 more than a new 9800X3D costs, as enthusiasts flock to old
    // DDR4 memory") et Jawa.gg (historique 12 mois, fourchette
    // $375-475, prix de vente moyen $430 ≈ 395-410€) -- cohérent avec le
    // phénomène déjà observé ailleurs dans ce catalogue (pénurie DDR5
    // qui pousse la demande vers les plateformes AM4/DDR4, cf. correction
    // Ryzen 7 2700X du 12-15). Pas d'annonce LeBonCoin FR directe trouvée
    // aujourd'hui -- correction prudente vers le bas de la fourchette US
    // convertie plutôt qu'un alignement complet sur les extrêmes
    // (>600$, liés au scalping de l'édition 10th Anniversary, non
    // représentatifs), à confirmer par une recherche LeBonCoin directe
    // au prochain cycle.
    min: 320,
    moyen: 370,
    max: 410,
    dateMaj: '2026-12-16',
    faciliteRevente: 0.95,
    decoteAnciennete: 1.05,
    tier: 4,
  },
  {
    id: 'ryzen-9-5950x',
    nom: 'AMD Ryzen 9 5950X',
    // Recherche LeBonCoin bruitée (mélange annonces CPU seul / PC complet) --
    // positionné par interpolation relative au-dessus du 5900X, ratio
    // historique 5950X/5900X ~1,25-1,3x.
    marque: 'AMD',
    socket: 'AM4',
    min: 250,
    moyen: 280,
    max: 315,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.68,
    decoteAnciennete: 1.02,
    tier: 4,
  },

  // --- Ère DDR5 récente (2022+) ---
  {
    id: 'i5-13400f',
    nom: 'Intel Core i5-13400F',
    marque: 'Intel',
    socket: 'LGA1700',
    // Corrigé le 2027-01-02 (vérification quotidienne IA) : l'ancienne
    // moyenne (145€) était quasiment au niveau du prix neuf actuel (149,95€
    // LDLC/Materiel.net boîte, 154,99-192,31€ Rue du Commerce), ce qui est
    // intenable pour de l'occasion -- neuf×0,7 ≈ 105-115€. Aucune annonce
    // LeBonCoin individuelle trouvée ce jour pour confirmer un 2e point
    // d'occasion direct (changement <30%, donc pas de règle des 2 sources
    // stricte) -- à reconfirmer sur LeBonCoin au prochain passage.
    min: 95,
    moyen: 120,
    max: 145,
    dateMaj: '2027-01-02',
    faciliteRevente: 0.8,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'i5-12600k',
    nom: 'Intel Core i5-12600K',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 130,
    moyen: 155,
    max: 180,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.65,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'i7-12700k',
    nom: 'Intel Core i7-12700K',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 185,
    moyen: 212,
    max: 240,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.7,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'i9-12900k',
    nom: 'Intel Core i9-12900K',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 230,
    moyen: 260,
    max: 290,
    dateMaj: '2026-08-24',
    faciliteRevente: 0.65,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'i9-12900ks',
    nom: 'Intel Core i9-12900KS',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 245,
    moyen: 280,
    max: 315,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.55,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'ryzen-7-7700x',
    nom: 'AMD Ryzen 7 7700X',
    marque: 'AMD',
    socket: 'AM5',
    // Corrigé le 2027-01-02 (vérification quotidienne IA) : 3 sources
    // convergentes sous l'ancienne fourchette -- neuf ~214€ (comparateur,
    // relevé du 10/11/2026) → neuf×0,7 ≈ 150€ ; moyenne d'occasion
    // LeBonCoin observée par zeus-pc.com ~145€ sur 16 annonces ; annonces
    // LeBonCoin individuelles CPU seul à 135€, 140€, 175€ (excellent état),
    // 200€ (avec boîte/facture).
    min: 125,
    moyen: 155,
    max: 190,
    dateMaj: '2027-01-02',
    faciliteRevente: 0.8,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'ryzen-5-7600',
    nom: 'AMD Ryzen 5 7600',
    marque: 'AMD',
    socket: 'AM5',
    min: 100,
    moyen: 130,
    max: 160,
    dateMaj: '2026-10-10',
    faciliteRevente: 0.82,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'ryzen-5-7600x',
    nom: 'AMD Ryzen 5 7600X',
    marque: 'AMD',
    socket: 'AM5',
    min: 100,
    moyen: 128,
    max: 155,
    dateMaj: '2026-10-10',
    faciliteRevente: 0.78,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'i5-13600k',
    nom: 'Intel Core i5-13600K',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 160,
    moyen: 185,
    max: 215,
    dateMaj: '2026-10-25',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'i5-13500',
    nom: 'Intel Core i5-13500',
    marque: 'Intel',
    socket: 'LGA1700',
    // Corrigé le 2026-12-23 (vérification quotidienne IA) : base figée depuis
    // le 08-25 (4 mois). Neuf introuvable chez LDLC/Materiel.net/TopAchat
    // (fiches retirées depuis des années, sanity check neuf×0,7 inexploitable).
    // 3 annonces LeBonCoin convergentes pour le CPU seul : 160€, 170€, 175€
    // (moyenne ~168€), nettement sous l'ancien moyen (200€, -16%).
    min: 150,
    moyen: 170,
    max: 195,
    dateMaj: '2026-12-23',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'ryzen-7-7700',
    nom: 'AMD Ryzen 7 7700',
    marque: 'AMD',
    socket: 'AM5',
    // Corrigé le 2026-12-25 (vérification quotidienne IA) : base jamais
    // réévaluée individuellement depuis le 10-11, retombée au-dessus du
    // marché réel. Neuf actuel ~217-220€ (zeus-pc.com, relevé 10/11/2026),
    // nettement sous les anciennes fiches catalogue LDLC (339,95€, prix
    // plein tarif non représentatif) ; médiane de ventes réelles Leboncoin
    // ~130€ (zeus-pc.com, 5 ventes oct. 2026) et annonces individuelles
    // 120-200€ (cluster 150-185€) convergent sous l'ancien moyen (180€).
    min: 135,
    moyen: 160,
    max: 190,
    dateMaj: '2026-12-25',
    faciliteRevente: 0.78,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'i5-14400f',
    nom: 'Intel Core i5-14400F',
    marque: 'Intel',
    socket: 'LGA1700',
    // Corrigé le 2026-10-30 : neuf actuel ~173-184€ (Rue du Commerce,
    // Materiel.net) -- l'ancien moyen (190€) dépassait même le neuf le moins
    // cher, incohérent. LeBonCoin (plusieurs annonces CPU seul) 125-170€,
    // sanity-check neuf×0,7 ≈ 123-129€ cohérent avec ce cluster.
    min: 120,
    moyen: 150,
    max: 180,
    dateMaj: '2026-10-30',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'i5-14600kf',
    nom: 'Intel Core i5-14600KF',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 160,
    moyen: 185,
    max: 210,
    dateMaj: '2026-10-25',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.0,
    tier: 4,
  },
  {
    id: 'ryzen-9-7900x',
    nom: 'AMD Ryzen 9 7900X',
    marque: 'AMD',
    socket: 'AM5',
    min: 215,
    moyen: 250,
    max: 285,
    dateMaj: '2026-10-11',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.03,
    tier: 5,
  },
  {
    id: 'ryzen-7-7800x3d',
    nom: 'AMD Ryzen 7 7800X3D',
    marque: 'AMD',
    socket: 'AM5',
    min: 220,
    moyen: 250,
    max: 285,
    dateMaj: '2026-10-11',
    faciliteRevente: 0.95,
    decoteAnciennete: 1.06,
    tier: 5,
  },
  {
    id: 'i7-13700kf',
    nom: 'Intel Core i7-13700KF',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 230,
    moyen: 260,
    max: 300,
    dateMaj: '2026-10-11',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'i7-13700k',
    // Corrigé le 2026-10-26 : la base (moyen 400€) avait fini par dépasser le
    // prix du neuf actuel (comparateur-gamer.fr 381,07€, Amazon.fr KF 366,57€),
    // ce qui est incohérent. Cluster eBay.de occasion 190-266€, sanity-check
    // neuf x0,7 ~259-267€ cohérent avec ce cluster -- dérive la plus nette
    // détectée dans la rotation du jour.
    nom: 'Intel Core i7-13700K',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 230,
    moyen: 265,
    max: 300,
    dateMaj: '2026-10-26',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'ryzen-9-7900x3d',
    nom: 'AMD Ryzen 9 7900X3D',
    marque: 'AMD',
    socket: 'AM5',
    // Corrigé le 2026-12-23 (vérification quotidienne IA) : le neuf a
    // nettement baissé depuis le 10-30 (569,95€ -> ~505-525€ actuellement,
    // comparateur-gamer.fr 09/11 + Powerplanet, 2 sources indépendantes
    // concordantes), ce qui rend l'ancienne logique "neuf×0,7 ne colle pas"
    // obsolète : neuf×0,7 implique maintenant ~355-370€ d'occasion, bien
    // au-dessus de l'ancien moyen (265€, -26 à -30% d'écart). Aucune annonce
    // LeBonCoin peer-to-peer exploitable trouvée (une seule, vendeur pro à
    // 803€, écartée comme outlier) ; plusieurs annonces eBay.de (vendeurs
    // pro/stock, donc une marge au-dessus du pair-à-pair) convergent à
    // 399-459€, cohérentes avec le haut du sanity check une fois la marge
    // pro retirée. min/moyen/max relevés prudemment vers le bas de cette
    // fourchette (pas le cluster eBay pro) faute de confirmation LeBonCoin
    // directe -- à reconfirmer dès qu'une annonce particulier apparaît.
    min: 300,
    moyen: 355,
    max: 410,
    dateMaj: '2026-12-23',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.05,
    tier: 5,
  },
  {
    id: 'i9-13900kf',
    nom: 'Intel Core i9-13900KF',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 300,
    moyen: 360,
    max: 430,
    dateMaj: '2026-10-11',
    faciliteRevente: 0.65,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'i9-13900k',
    nom: 'Intel Core i9-13900K',
    marque: 'Intel',
    socket: 'LGA1700',
    // Corrigé le 2026-10-21 : neuf actuel ~536-544€ (plusieurs revendeurs),
    // cohérent avec le sibling i9-13900KF (300/360/430€, vérifié le 10-11)
    // une fois le premium K/KF (~1,12x) appliqué -- l'ancien moyen (480€)
    // était ~18% trop haut.
    min: 340,
    moyen: 405,
    max: 485,
    dateMaj: '2026-10-21',
    faciliteRevente: 0.65,
    decoteAnciennete: 1.0,
    tier: 5,
  },
  {
    id: 'ryzen-9-7950x',
    nom: 'AMD Ryzen 9 7950X',
    marque: 'AMD',
    socket: 'AM5',
    // Corrigé le 2026-10-30 : marché neuf résiduel peu fiable (fin de vie,
    // remplacé par le 9950X) ; donnée occasion solide -- zeus-pc.com cite
    // ~300€ sur LeBonCoin (12 annonces), confirmé par un cluster LeBonCoin
    // direct 290-350€ (CPU seul, bundle à 800€ exclu). Ancien moyen (385€)
    // ~17% trop haut.
    min: 280,
    moyen: 320,
    max: 370,
    dateMaj: '2026-10-30',
    faciliteRevente: 0.68,
    decoteAnciennete: 1.03,
    tier: 5,
  },
  {
    id: 'i7-14700kf',
    nom: 'Intel Core i7-14700KF',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 240,
    moyen: 290,
    max: 360,
    dateMaj: '2026-10-11',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.02,
    tier: 5,
  },
  {
    id: 'i7-14700k',
    nom: 'Intel Core i7-14700K',
    marque: 'Intel',
    socket: 'LGA1700',
    // Corrigé le 2026-10-21 : neuf actuel ~416-445€ (achatmoinscher/
    // Alternate/Amazon) et sibling i7-14700KF (240/290/360€, vérifié le
    // 10-11) convergent vers ~335€ moyen -- l'ancien moyen (445€) était
    // ~25% trop haut.
    min: 280,
    moyen: 335,
    max: 405,
    dateMaj: '2026-10-21',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.02,
    tier: 5,
  },
  {
    id: 'ryzen-9-7950x3d',
    nom: 'AMD Ryzen 9 7950X3D',
    marque: 'AMD',
    socket: 'AM5',
    min: 390,
    moyen: 435,
    max: 480,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.72,
    decoteAnciennete: 1.05,
    tier: 5,
  },
  {
    id: 'i9-14900kf',
    nom: 'Intel Core i9-14900KF',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 340,
    moyen: 400,
    max: 460,
    dateMaj: '2026-10-11',
    faciliteRevente: 0.62,
    decoteAnciennete: 1.02,
    tier: 5,
  },
  {
    id: 'i9-14900k',
    nom: 'Intel Core i9-14900K',
    marque: 'Intel',
    socket: 'LGA1700',
    min: 340,
    moyen: 380,
    max: 420,
    dateMaj: '2026-10-10',
    faciliteRevente: 0.62,
    decoteAnciennete: 1.02,
    tier: 5,
  },
  {
    id: 'ryzen-5-9600x',
    nom: 'AMD Ryzen 5 9600X',
    marque: 'AMD',
    socket: 'AM5',
    // Recalibré le 2026-11-12 : le neuf a nettement baissé depuis le
    // lancement -- tracker hebdo Cowcotland 169,90€ (semaine du 30/10 au
    // 06/11), confirmé par comparateur-gamer.fr/Amazon.fr (189,51€, 29/09)
    // et achatmoinscher.com/Cdiscount (180,28€) -- soit neuf x0,7 ≈ 119-134€,
    // nettement sous l'ancienne base (moyen=175€, figée depuis le 10-22).
    min: 110,
    moyen: 135,
    max: 160,
    dateMaj: '2026-11-12',
    faciliteRevente: 0.82,
    decoteAnciennete: 1.06,
    tier: 4,
  },
  {
    id: 'core-ultra-5-245k',
    nom: 'Intel Core Ultra 5 245K',
    marque: 'Intel',
    socket: 'LGA1851',
    // Recalibré le 2026-11-12 : neuf stable ~200-204€ toute l'année 2026
    // (Cowcotland, comparateur-gamer.fr 26/07) -- confirme que le calibrage
    // du 10-13 (resté ancré sur le neuf x0,7 sans donnée occasion directe)
    // était trop haut. Seule donnée occasion trouvée : Cybertek (reconditionné
    // pro, garantie) à 188,91€, logiquement au-dessus d'un pair-à-pair --
    // utilisé comme repère haut, pas comme moyenne.
    min: 125,
    moyen: 150,
    max: 180,
    dateMaj: '2026-11-12',
    faciliteRevente: 0.6,
    decoteAnciennete: 1.02,
    tier: 4,
  },
  {
    id: 'ryzen-7-9700x',
    nom: 'AMD Ryzen 7 9700X',
    marque: 'AMD',
    socket: 'AM5',
    // Recalibré le 2026-10-13 : 6 annonces LeBonCoin indépendantes (CPU
    // seul) groupées à 150-290€, médiane ~200€, cohérent avec le neuf
    // actuel (~350-360€ LDLC) x0,7 ≈ 248€. L'override eBay actif depuis le
    // 02/10 à moyen=410,87€ (jamais vérifié depuis) est indéfendable --
    // supérieur au neuf lui-même.
    min: 165,
    moyen: 205,
    max: 245,
    dateMaj: '2026-10-13',
    faciliteRevente: 0.82,
    decoteAnciennete: 1.06,
    tier: 5,
  },
  {
    id: 'core-ultra-7-265k',
    nom: 'Intel Core Ultra 7 265K',
    marque: 'Intel',
    socket: 'LGA1851',
    // Recalibré le 2026-10-13 : LeBonCoin (220€, 200€) et eBay UK (vente
    // conclue ~301€) convergent vers ~240€, contre moyen=315€ en base --
    // écart ~24%, hors tolérance.
    min: 220,
    moyen: 255,
    max: 290,
    dateMaj: '2026-10-13',
    faciliteRevente: 0.65,
    decoteAnciennete: 1.02,
    tier: 5,
  },
  {
    id: 'ryzen-9-9900x',
    nom: 'AMD Ryzen 9 9900X',
    marque: 'AMD',
    socket: 'AM5',
    // Recalibré le 2026-10-13 : LeBonCoin "vrai occasion bon état" 300€
    // (x2, Perpignan/Strasbourg), cohérent avec neuf LDLC (439,95€) x0,7
    // ≈ 308€ -- vs moyen=380€ en base, écart ~20%, hors tolérance.
    min: 270,
    moyen: 310,
    max: 350,
    dateMaj: '2026-10-13',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.07,
    tier: 5,
  },
  {
    id: 'ryzen-7-9800x3d',
    nom: 'AMD Ryzen 7 9800X3D',
    marque: 'AMD',
    socket: 'AM5',
    // Recalibré le 2026-11-12 : le marché s'est redressé depuis l'incident
    // du 08-26 -- le neuf FR est remonté à ~410-450€ (Grosbill, Cowcotland,
    // comparateur-gamer.fr/PCComponentes/CDiscount, relevés août-oct. 2026)
    // et l'occasion suit à 350-390€ (LeBonCoin : vente conclue 355€, annonce
    // "bon état" 380€ ; eBay.de occasion 390€) -- ce CPU gaming très demandé
    // retient ~85-90% de sa valeur neuve, pas 70%. L'ancienne base (moyen
    // 300€, figée depuis la correction du 08-26) est maintenant trop basse.
    // CPU très récent, marché qui bouge vite -- à revérifier fréquemment.
    min: 310,
    moyen: 355,
    max: 400,
    dateMaj: '2026-11-12',
    faciliteRevente: 0.97,
    decoteAnciennete: 1.08,
    tier: 5,
  },
  {
    id: 'core-ultra-9-285k',
    nom: 'Intel Core Ultra 9 285K',
    marque: 'Intel',
    socket: 'LGA1851',
    min: 385,
    moyen: 440,
    max: 495,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.62,
    decoteAnciennete: 1.03,
    tier: 5,
  },
  {
    id: 'ryzen-9-9950x',
    nom: 'AMD Ryzen 9 9950X',
    // Corrigé le 2026-11-27 (vérification quotidienne IA, rotation matériel
    // récent -- base figée depuis le 08-25, jamais réévaluée individuellement) :
    // 3 sources indépendantes convergentes situent le marché nettement sous
    // l'ancien moyen (470€) -- comparateur Zeus-PC donne explicitement "en
    // occasion sur LeBonCoin, comptez environ 395€ (prix médian des annonces)" ;
    // cluster d'annonces LeBonCoin directes 360-480€ ; eBay.de occasion ~419€
    // (vente conclue ~430€). Sanity check cohérent : neuf ~508-520€
    // (comparateur-gamer.fr, Geizhals.de) × 0.7 ≈ 356€, proche de la médiane
    // Zeus-PC. Écart ~15% par rapport à l'ancienne base, comparable en nature
    // (mais bien plus modéré) à l'incident du 9800X3D de 08-2026.
    marque: 'AMD',
    socket: 'AM5',
    min: 360,
    moyen: 400,
    max: 450,
    dateMaj: '2026-11-27',
    faciliteRevente: 0.7,
    decoteAnciennete: 1.07,
    tier: 5,
  },
  {
    id: 'ryzen-9-9950x3d',
    nom: 'AMD Ryzen 9 9950X3D',
    marque: 'AMD',
    socket: 'AM5',
    min: 480,
    moyen: 540,
    max: 600,
    dateMaj: '2026-08-25',
    faciliteRevente: 0.75,
    decoteAnciennete: 1.09,
    tier: 5,
  },
]

interface PriceOverride {
  min: number
  moyen: number
  max: number
  dateMaj: string
}

const cpuOverridesTyped = cpuOverrides as Record<string, PriceOverride>

// Composants ajoutés par l'agent quotidien (scripts/agent/) après preuves
// multiples ; un identifiant déjà présent dans BASE_CPUS l'emporte toujours
// (la base écrite/relue à la main prime sur la copie de l'agent).
const AGENT_CPUS = (addedCpus as unknown as CpuPricing[]).filter(
  (added) => !BASE_CPUS.some((base) => base.id === added.id),
)

export const CPUS: CpuPricing[] = [...BASE_CPUS, ...AGENT_CPUS].map((cpu) => {
  const override = cpuOverridesTyped[cpu.id]
  if (!override) return cpu
  return { ...cpu, min: override.min, moyen: override.moyen, max: override.max, dateMaj: override.dateMaj }
})
