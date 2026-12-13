/** All geometry is in killzone inches, origin top-left, y down.
 *  Pixels appear only at I/O boundaries (calibration UI, pointer events). */

export interface Vec {
  x: number
  y: number
}

/** Vertices in order; closed implicitly (last connects to first). */
export type Polygon = Vec[]

export const PIECE_KINDS = ['stronghold', 'ruin', 'rubble', 'wall', 'pillar'] as const
export type PieceKind = typeof PIECE_KINDS[number]

export interface PieceDef {
  id: string
  name: string
  kind: PieceKind
  /** Footprint in piece-local inches (origin = rotation pivot). For
   *  strongholds this is the outer-extent polygon (wall ring outline). */
  outer: Polygon
  /** Strongholds only: open floor inside the walls. Markers may be placed
   *  wholly inside this; the ring between outer and innerFloor is blocked. */
  innerFloor?: Polygon
  /** Sub-regions of this piece marked as Accessible terrain (piece-local inches).
   *  A piece may have several. Equipment placed within 2" of any is flagged. */
  accessible?: Polygon[]
}

export interface KillzoneCatalogue {
  pieces: PieceDef[]
}

export interface PiecePlacement {
  /** Stable per-instance identity, distinct from `pieceId` (the catalogue
   *  type). Several placements may share one `pieceId`. Assigned at edit time;
   *  not required in persisted map JSON. */
  id?: string
  pieceId: string
  x: number
  y: number
  rotationDeg: number
}

export type AnchorEdge = 'left' | 'right' | 'top' | 'bottom'

export interface DropZone {
  id: string
  name: string
  polygon: Polygon
  anchorEdge: AnchorEdge
}

export type ObjectiveRole = 'center' | 'other'

export interface Objective {
  id: string
  role: ObjectiveRole
  center: Vec
  /** Human-readable label for the annotation UI; falls back to id. */
  name?: string
}

export interface AnnotatedMap {
  id: string
  name: string
  killzone: string
  /** Layout image URL (decoration after calibration). */
  image: string
  widthIn: number
  heightIn: number
  /** Pixel↔inch calibration: px = originPx + inch * pxPerInch (per axis). */
  pxPerInchX: number
  pxPerInchY: number
  originPx: Vec
  placements: PiecePlacement[]
  dropZones: DropZone[]
  objectives: Objective[]
  /** True while the annotation is approximate / unverified. */
  draft?: boolean
  notes?: string
}

/** Five Tunnel marker positions, index = marker number. */
export type Chain = Vec[]

export interface Scores {
  /** Sum of sigmoid proximity scores (one per objective) of the TUNNEL to each
   *  objective. Best-effort closeness; doesn't require full coverage. Higher = better. */
  objectiveDistance: number
  /** Distinct terrain pieces crossed by between-segments. Higher = better. */
  zigzag: number
  /** Smallest N (0–4) whose partial TUNNEL reaches center obj control range; 5 = never. Lower = better. */
  centerAccess: number
  /** Objectives whose control-range disk lies wholly within 2" of the TUNNEL. Higher = better. */
  coverage: number
  /** Min distance (in) from home objective centre to a valid unburrow base centre. Lower = better. */
  homeUnburrow: number
  /** Max perpendicular distance (in) from anchor edge to any marker. Higher = better. */
  forwardReach: number
}

/** Display/iteration order follows the weighted-sum priority. */
export const SCORE_AXES: { key: keyof Scores; label: string; higherIsBetter: boolean; help: string }[] = [
  {
    key: 'objectiveDistance',
    label: 'Distance to objectives',
    higherIsBetter: true,
    help: 'Sum of how close the tunnel passes to each objective. Passing nearer to more objectives scores higher.'
  },
  {
    key: 'forwardReach',
    label: 'Forward reach',
    higherIsBetter: true,
    help: 'Farthest distance any tunnel marker extends out from your map edge.',
  },
  {
    key: 'centerAccess',
    label: 'Access to mid objective',
    higherIsBetter: false,
    help: 'The earliest marker (0-4) at which the partial tunnel reaches within unburrow-range of the centre objective.',
  },
  {
    key: 'homeUnburrow',
    label: 'Home obj unburrow',
    higherIsBetter: false,
    help: 'Shortest distance from a legal unburrow location on the tunnel to your home objective.',
  },
  {
    key: 'coverage',
    label: 'Objectives covered by Tremorscythe',
    higherIsBetter: true,
    help: 'Number of objectives whose entire control range sit wholly within 2" of the tunnel, i.e. fully covered by the Tremorscythe interrupt.',
  },
  {
    key: 'zigzag',
    label: 'Terrain crossings',
    higherIsBetter: true,
    help: 'Number of distinct terrain pieces the tunnel crosses on its between-marker segments.',
  },
]

/** A scored tunnel chain produced by the generator. Not a Plan — the user
 *  picks one to load into the current Slide's tunnel. (Was `ScoredPlan`.) */
export interface TunnelCandidate {
  mapId: string
  dropZoneId: string
  markers: Chain
  scores: Scores
  /** Axis keys this candidate is best at among the presented set. */
  wins: (keyof Scores)[]
}

/** Fixed palette for board Objects. Stored as a token, not a hex value. */
export const OBJECT_COLORS = ['red', 'blue', 'yellow', 'green', 'white', 'black'] as const
export type ObjectColor = (typeof OBJECT_COLORS)[number]

interface BaseObject {
  id: string
  /** Human-readable text shown on/near the object. May be empty. */
  label: string
}

/** Circle: position (centre) + diameter in mm. */
export interface CircleObject extends BaseObject {
  kind: 'circle'
  x: number
  y: number
  sizeMm: number
  color: ObjectColor
  /** When set, draw a 1" control-range band around the shape. */
  showControlRange?: boolean
}

/** Ellipse: centre, rotation, and the two axis diameters in mm. `widthMm` runs
 *  along the local x-axis (set by rotation), `heightMm` along the local y-axis. */
export interface EllipseObject extends BaseObject {
  kind: 'ellipse'
  x: number
  y: number
  rotationDeg: number
  widthMm: number
  heightMm: number
  color: ObjectColor
  /** When set, draw a 1" control-range band around the shape. */
  showControlRange?: boolean
}

/** Rectangle: centre, rotation, and dimensions in mm. `lengthMm` runs along
 *  the local facing axis (set by rotation); `widthMm` is perpendicular. */
export interface RectObject extends BaseObject {
  kind: 'rect'
  x: number
  y: number
  rotationDeg: number
  lengthMm: number
  widthMm: number
  color: ObjectColor
  /** When set, draw a 1" control-range band around the shape. */
  showControlRange?: boolean
}

/** Arrow from (x1,y1) to (x2,y2). */
export interface ArrowObject extends BaseObject {
  kind: 'arrow'
  x1: number
  y1: number
  x2: number
  y2: number
  color: ObjectColor
  showLength?: boolean
}

/** Free text anchored at a position. */
export interface TextObject extends BaseObject {
  kind: 'text'
  x: number
  y: number
}

export type SlideObject = CircleObject | EllipseObject | RectObject | ArrowObject | TextObject
export type ObjectKind = SlideObject['kind']

/** One independent board state within a Plan: its own map and drop zone, an
 *  optional tunnel, plus Objects. Each Slide may sit on a different map. */
export interface Slide {
  id: string
  name: string
  mapId: string
  dropZoneId: string
  /** Five Tunnel markers, or null if this Slide has no tunnel. */
  markers: Chain | null
  objects: SlideObject[]
}

/** A named, URL-shareable collection of Slides. Each Slide carries its own
 *  (map, drop zone), so a single Plan can span several killzones. */
export interface Plan {
  name: string
  slides: Slide[]
}

/** A terrain piece resolved to world (killzone) inches. */
export interface WorldPiece {
  /** Instance identity of the placement this was resolved from, when known. */
  placementId?: string
  pieceId: string
  name: string
  kind: PieceKind
  outer: Polygon
  innerFloor?: Polygon
  /** Sub-regions marked as Accessible terrain, resolved to world inches. */
  accessible?: Polygon[]
  /** Precomputed outer bounding box for cheap rejection. */
  bbox: { minX: number; minY: number; maxX: number; maxY: number }
}
