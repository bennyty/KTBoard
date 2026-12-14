import type { AnnotatedMap, KillzoneCatalogue } from '@/model/types'
import volkusCatalogueJson from './volkus-catalogue.json'
import gallowdarkCatalogueJson from './gallowdark-catalogue.json'
import twCatalogueJson from './tombworld-catalogue.json'
import volkus1 from './2024-volkus-1.json'
import volkus2 from './2024-volkus-2.json'
import volkus3 from './2024-volkus-3.json'
import volkus4 from './2024-volkus-4.json'
import volkus5 from './2024-volkus-5.json'
import volkus6 from './2024-volkus-6.json'
import volkus7 from './2025-volkus-1.json'
import volkus8 from './2025-volkus-2.json'
import volkus9 from './2025-volkus-3.json'
import volkus10 from './2025-volkus-4.json'
import volkus11 from './2025-volkus-5.json'
import volkus12 from './2025-volkus-6.json'
import volkus26_1 from './2026-volkus-1.json'
import volkus26_2 from './2026-volkus-2.json'
import volkus26_3 from './2026-volkus-3.json'
import volkus26_4 from './2026-volkus-4.json'
import volkus26_5 from './2026-volkus-5.json'
import volkus26_6 from './2026-volkus-6.json'
import tw26_1 from './2026-tombworld-1.json'
import tw26_2 from './2026-tombworld-2.json'
import tw26_3 from './2026-tombworld-3.json'
import tw26_4 from './2026-tombworld-4.json'
import tw26_5 from './2026-tombworld-5.json'
import tw26_6 from './2026-tombworld-6.json'
import armageddon26_1 from './2026-armageddon-1.json'
import armageddon26_2 from './2026-armageddon-2.json'
import armageddon26_3 from './2026-armageddon-3.json'
import armageddon26_4 from './2026-armageddon-4.json'
import armageddon26_5 from './2026-armageddon-5.json'
import armageddon26_6 from './2026-armageddon-6.json'
import hivesprawl26_1 from './2026-hivesprawl-1.json'
import hivesprawl26_2 from './2026-hivesprawl-2.json'
import hivesprawl26_3 from './2026-hivesprawl-3.json'
import hivesprawl26_4 from './2026-hivesprawl-4.json'
import hivesprawl26_5 from './2026-hivesprawl-5.json'
import hivesprawl26_6 from './2026-hivesprawl-6.json'
import tw1 from './tombworld-1.json'
import tw2 from './tombworld-2.json'
import tw3 from './tombworld-3.json'
import tw4 from './tombworld-4.json'
import tw5 from './tombworld-5.json'
import tw6 from './tombworld-6.json'
import gd1 from './gallowdark-1.json'
import gd2 from './gallowdark-2.json'
import gd3 from './gallowdark-3.json'
import gd4 from './gallowdark-4.json'
import gd5 from './gallowdark-5.json'
import gd6 from './gallowdark-6.json'
import wtc1 from './WTC 2026 ITD 1.3 1.json'
import wtc2 from './WTC 2026 ITD 1.3 2.json'
import wtc3 from './WTC 2026 ITD 1.3 3.json'
import wtc4 from './WTC 2026 ITD 1.3 4.json'
import wtc5 from './WTC 2026 ITD 1.3 5.json'
import wtc6 from './WTC 2026 ITD 1.3 6.json'
import wtc_catalogue from './wtc_itd-catalogue.json'
import wtc_mechlen_1_1 from './2025-mechlen-1.1.json'
import wtc_mechlen_1_2 from './2025-mechlen-1.2.json'
import wtc_mechlen_2_1 from './2025-mechlen-2.1.json'
import wtc_mechlen_5_1 from './2025-mechlen-5.1.json'
import wtc_mechlen_6_1 from './2025-mechlen-6.1.json'
import wtc_mechlen_6_2 from './2025-mechlen-6.2.json'
import mechlen_catalogue from './mechlen-catalogue.json'
import armageddon_catalogue from './armageddon-catalogue.json'
import hivesprawl_catalogue from './hivesprawl-catalogue.json'
import one_obj_map from './one-obj-test-map.json'

export const catalogues: Record<string, KillzoneCatalogue> = {
  volkus: volkusCatalogueJson as KillzoneCatalogue,
  gallowdark: gallowdarkCatalogueJson as KillzoneCatalogue,
  tombworld: twCatalogueJson as KillzoneCatalogue,
  wtc_itd: wtc_catalogue as KillzoneCatalogue,
  mechlen: mechlen_catalogue as KillzoneCatalogue,
  armageddon: armageddon_catalogue as KillzoneCatalogue,
  hivesprawl: hivesprawl_catalogue as KillzoneCatalogue,
}

export interface MapGroup {
  name: string
  archived?: boolean
  maps: AnnotatedMap[]
}

export const maps: MapGroup[] = [
  {
    name: 'Hivesprawl',
    maps: [
      hivesprawl26_1 as AnnotatedMap,
      hivesprawl26_2 as AnnotatedMap,
      hivesprawl26_3 as AnnotatedMap,
      hivesprawl26_4 as AnnotatedMap,
      hivesprawl26_5 as AnnotatedMap,
      hivesprawl26_6 as AnnotatedMap,
    ]
  },
  {
    name: 'Armageddon 2026',
    maps: [
      armageddon26_1 as AnnotatedMap,
      armageddon26_2 as AnnotatedMap,
      armageddon26_3 as AnnotatedMap,
      armageddon26_4 as AnnotatedMap,
      armageddon26_5 as AnnotatedMap,
      armageddon26_6 as AnnotatedMap,
    ]
  },
  {
    name: 'Volkus 2026',
    maps: [
      volkus26_1 as AnnotatedMap,
      volkus26_2 as AnnotatedMap,
      volkus26_3 as AnnotatedMap,
      volkus26_4 as AnnotatedMap,
      volkus26_5 as AnnotatedMap,
      volkus26_6 as AnnotatedMap,
    ]
  },
  {
    name: 'Tombworld 2026',
    maps: [
      tw26_1 as AnnotatedMap,
      tw26_2 as AnnotatedMap,
      tw26_3 as AnnotatedMap,
      tw26_4 as AnnotatedMap,
      tw26_5 as AnnotatedMap,
      tw26_6 as AnnotatedMap,
    ]
  },
  {
    name: 'WTC 2026 ITD',
    archived: true,
    maps: [
      wtc1 as AnnotatedMap,
      wtc2 as AnnotatedMap,
      wtc3 as AnnotatedMap,
      wtc4 as AnnotatedMap,
      wtc5 as AnnotatedMap,
      wtc6 as AnnotatedMap,
    ]
  },
  {
    name: 'Volkus 2025',
    archived: true,
    maps: [
      volkus7 as AnnotatedMap,
      volkus8 as AnnotatedMap,
      volkus9 as AnnotatedMap,
      volkus10 as AnnotatedMap,
      volkus11 as AnnotatedMap,
      volkus12 as AnnotatedMap,
    ]
  },
  {
    name: 'Gallowdark 2025',
    archived: true,
    maps: [
      gd1 as AnnotatedMap,
      gd2 as AnnotatedMap,
      gd3 as AnnotatedMap,
      gd4 as AnnotatedMap,
      gd5 as AnnotatedMap,
      gd6 as AnnotatedMap,
    ]
  },
  {
    name: 'Tombworld 2025',
    archived: true,
    maps: [
      tw1 as AnnotatedMap,
      tw2 as AnnotatedMap,
      tw3 as AnnotatedMap,
      tw4 as AnnotatedMap,
      tw5 as AnnotatedMap,
      tw6 as AnnotatedMap,
    ]
  },
  {
    name: 'WTC 2025 Open Mechlen',
    archived: true,
    maps: [
      wtc_mechlen_1_1 as AnnotatedMap,
      wtc_mechlen_1_2 as AnnotatedMap,
      wtc_mechlen_2_1 as AnnotatedMap,
      wtc_mechlen_5_1 as AnnotatedMap,
      wtc_mechlen_6_1 as AnnotatedMap,
      wtc_mechlen_6_2 as AnnotatedMap,
    ]
  },
  {
    name: 'Volkus 2024',
    archived: true,
    maps: [
      volkus1 as AnnotatedMap,
      volkus2 as AnnotatedMap,
      volkus3 as AnnotatedMap,
      volkus4 as AnnotatedMap,
      volkus5 as AnnotatedMap,
      volkus6 as AnnotatedMap,
    ]
  },
]

export function getMap(id: string): AnnotatedMap | undefined {
  for (const mapGroup of maps) {
    const map = mapGroup.maps.find((m) => m.id === id)
    if (map) {
      return map
    }
  }
}

export const DEFAULT_MAP = volkus26_1 as AnnotatedMap

export function getCatalogue(killzone: string): KillzoneCatalogue | undefined {
  return catalogues[killzone]
}

// let pillars: any[] = []
// let walls: any[] = []
// let other: any[] = []
// tw1.placements.forEach((p) => {
//   if (p.pieceId === 'tw-pillar') {
//     pillars.push(p)
//   } else if (p.pieceId === 'tw-wall') {
//     walls.push(p)
//   } else {
//     other.push(p)
//   }
// })
// console.log(JSON.stringify([
//   ...other,
//   ...walls,
//   ...pillars,
// ], null, 2))