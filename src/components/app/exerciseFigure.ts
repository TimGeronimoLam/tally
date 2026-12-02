import type { BuiltinExercise } from '../../db/builtins.ts'

/**
 * Side-view figure for the exercise guides. Pure geometry: each
 * exercise maps a phase `p` (0 = start position, 1 = the far end of the
 * rep) to joint positions. Hands and feet that rest on the floor or a bar
 * stay put and the limbs between them bend to reach (two-bone IK), so
 * every segment keeps its length through the whole rep.
 *
 * Coordinates are SVG user units, y pointing down; `FRAMES` crops each
 * exercise to a box around where its figure moves.
 */

export type Point = readonly [number, number]

export interface Pose {
  head: Point
  shoulder: Point
  elbow: Point
  hand: Point
  hip: Point
  knee: Point
  ankle: Point
  toe: Point
}

export const FLOOR_Y = 128
export const BAR_Y = 22
export const HEAD_R = 8

/** Segment lengths. */
export const SEG = {
  torso: 38,
  upperArm: 20,
  forearm: 19,
  thigh: 26,
  shin: 25,
  foot: 9,
  /** Shoulder joint to the centre of the head. */
  neck: 10,
} as const

const LEG = SEG.thigh + SEG.shin
const ARM = SEG.upperArm + SEG.forearm

const rad = (deg: number) => (deg * Math.PI) / 180
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const lerpPt = (a: Point, b: Point, t: number): Point => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
]
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]]
const scale = (a: Point, k: number): Point => [a[0] * k, a[1] * k]
const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]]
const len = (a: Point) => Math.hypot(a[0], a[1])
const unit = (a: Point): Point => scale(a, 1 / (len(a) || 1))
/** A step of `length` at `deg` degrees (0 = right, 90 = down). */
const polar = (from: Point, length: number, deg: number): Point => [
  from[0] + length * Math.cos(rad(deg)),
  from[1] + length * Math.sin(rad(deg)),
]

/**
 * Two-bone IK: the middle joint of a limb from `root` towards `target`,
 * and where the limb's end lands (on the target when it can reach). The
 * joint bends to the left of the root→target direction as drawn, which
 * is what every pose here needs: elbows back and up, knees forward.
 */
export function bend(
  root: Point,
  target: Point,
  l1: number,
  l2: number,
): { joint: Point; end: Point } {
  const toTarget = sub(target, root)
  const u = unit(toTarget)
  const d = Math.min(Math.max(len(toTarget), Math.abs(l1 - l2)), l1 + l2)
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d)
  const h = Math.sqrt(Math.max(0, l1 * l1 - along * along))
  const joint: Point = [
    root[0] + u[0] * along - u[1] * h,
    root[1] + u[1] * along + u[0] * h,
  ]
  return { joint, end: add(joint, scale(unit(sub(target, joint)), l2)) }
}

function headAbove(shoulder: Point, hip: Point): Point {
  return add(shoulder, scale(unit(sub(shoulder, hip)), SEG.neck))
}

/** Body in one straight line from the ankle, tilted `deg` above the floor. */
function straightBody(ankle: Point, deg: number) {
  const dir: Point = [Math.cos(rad(deg)), -Math.sin(rad(deg))]
  const knee = add(ankle, scale(dir, SEG.shin))
  const hip = add(ankle, scale(dir, LEG))
  const shoulder = add(ankle, scale(dir, LEG + SEG.torso))
  return { knee, hip, shoulder, head: add(shoulder, scale(dir, SEG.neck)) }
}

// Push-up: toes and hands planted, the body pivots about the ankle.
const PUSH_ANKLE: Point = [60, FLOOR_Y - 8]
const PUSH_TOE: Point = [64, FLOOR_Y]
const PUSH_TOP = Math.asin(
  (PUSH_ANKLE[1] - (FLOOR_Y - ARM)) / (LEG + SEG.torso),
)
const PUSH_HAND: Point = [
  PUSH_ANKLE[0] + Math.cos(PUSH_TOP) * (LEG + SEG.torso),
  FLOOR_Y,
]
/** Shoulders a fist above the floor at the bottom. */
const PUSH_BOTTOM_SHOULDER_Y = FLOOR_Y - 14

function pushup(p: number): Pose {
  const top = PUSH_TOP * (180 / Math.PI)
  const bottom =
    Math.asin((PUSH_ANKLE[1] - PUSH_BOTTOM_SHOULDER_Y) / (LEG + SEG.torso)) *
    (180 / Math.PI)
  const body = straightBody(PUSH_ANKLE, lerp(top, bottom, p))
  const arm = bend(body.shoulder, PUSH_HAND, SEG.upperArm, SEG.forearm)
  return {
    ...body,
    elbow: arm.joint,
    hand: arm.end,
    ankle: PUSH_ANKLE,
    toe: PUSH_TOE,
  }
}

// Squat: feet flat, hips travel back and down until the thighs are level.
const SQUAT_ANKLE: Point = [112, FLOOR_Y - 8]
const SQUAT_TOE: Point = [123, FLOOR_Y]
const SQUAT_TOP_HIP: Point = [SQUAT_ANKLE[0] - 2, SQUAT_ANKLE[1] - LEG + 0.5]
/** Knee at the bottom: the shin leans 32° forward. */
const SQUAT_BOTTOM_KNEE = polar(SQUAT_ANKLE, SEG.shin, -90 + 32)
const SQUAT_BOTTOM_HIP: Point = [
  SQUAT_BOTTOM_KNEE[0] - SEG.thigh,
  SQUAT_BOTTOM_KNEE[1],
]
/** Height of the thighs at the bottom: the line they reach. */
export const SQUAT_DEPTH_Y = SQUAT_BOTTOM_KNEE[1]

function squat(p: number): Pose {
  const hip = lerpPt(SQUAT_TOP_HIP, SQUAT_BOTTOM_HIP, p)
  const leg = bend(SQUAT_ANKLE, hip, SEG.shin, SEG.thigh)
  // Torso from almost upright to leaning well forward.
  const shoulder = polar(hip, SEG.torso, lerp(-84, -48, p))
  // Arms come up to reach forward for balance.
  const armDeg = lerp(82, -4, p)
  const elbow = polar(shoulder, SEG.upperArm, armDeg)
  return {
    head: headAbove(shoulder, hip),
    shoulder,
    elbow,
    hand: polar(elbow, SEG.forearm, armDeg - 4),
    hip,
    knee: leg.joint,
    ankle: SQUAT_ANKLE,
    toe: SQUAT_TOE,
  }
}

// Pull-up: hands on the bar, the body rises until the chin clears it.
export const PULL_HAND: Point = [122, BAR_Y]
const PULL_BOTTOM_SHOULDER: Point = [PULL_HAND[0] - 4, BAR_Y + ARM - 0.5]
/** Chin just over the bar, head a little behind it. */
const PULL_TOP_SHOULDER: Point = [PULL_HAND[0] - 9, BAR_Y + 2]

function pullup(p: number): Pose {
  const shoulder = lerpPt(PULL_BOTTOM_SHOULDER, PULL_TOP_SHOULDER, p)
  const arm = bend(shoulder, PULL_HAND, SEG.upperArm, SEG.forearm)
  // Body hangs with a slight lean back, knees bent and feet behind.
  const hip = polar(shoulder, SEG.torso, lerp(96, 100, p))
  const knee = polar(hip, SEG.thigh, lerp(84, 80, p))
  const ankle = polar(knee, SEG.shin, lerp(158, 162, p))
  return {
    head: headAbove(shoulder, hip),
    shoulder,
    elbow: arm.joint,
    hand: arm.end,
    hip,
    knee,
    ankle,
    toe: polar(ankle, SEG.foot, 165),
  }
}

// Forearm plank: a held position; elbows under the shoulders.
const PLANK_ELBOW: Point = [152, FLOOR_Y]
const PLANK_SHOULDER: Point = [PLANK_ELBOW[0], FLOOR_Y - SEG.upperArm]
const PLANK_ANKLE_Y = FLOOR_Y - 8
const PLANK_DEG =
  180 +
  Math.asin((PLANK_ANKLE_Y - PLANK_SHOULDER[1]) / (LEG + SEG.torso)) *
    (180 / Math.PI)

function plank(): Pose {
  const toAnkle: Point = [Math.cos(rad(PLANK_DEG)), -Math.sin(rad(PLANK_DEG))]
  const at = (d: number) => add(PLANK_SHOULDER, scale(toAnkle, d))
  const ankle = at(LEG + SEG.torso)
  return {
    head: at(-SEG.neck),
    shoulder: PLANK_SHOULDER,
    elbow: PLANK_ELBOW,
    hand: [PLANK_ELBOW[0] + SEG.forearm, FLOOR_Y],
    hip: at(SEG.torso),
    knee: at(SEG.torso + SEG.thigh),
    ankle,
    toe: [ankle[0] + 4, FLOOR_Y],
  }
}

/**
 * viewBox per exercise (x, y, width, height), cropped around the motion:
 * 2:1 for the floor exercises, 1.6:1 for the upright ones.
 */
export const FRAMES: Record<
  BuiltinExercise,
  readonly [number, number, number, number]
> = {
  pushups: [40, 64, 144, 72],
  plank: [40, 64, 144, 72],
  squats: [30, 10, 198, 124],
  pullups: [8, 3, 216, 135],
}

export function poseAt(exercise: BuiltinExercise, p: number): Pose {
  switch (exercise) {
    case 'pushups':
      return pushup(p)
    case 'squats':
      return squat(p)
    case 'pullups':
      return pullup(p)
    case 'plank':
      return plank()
  }
}

/**
 * Timing of one rep, in seconds: moving to the far end, holding there,
 * coming back, resting at the start.
 */
const REP: Record<BuiltinExercise, readonly [number, number, number, number]> =
  {
    pushups: [1.1, 0.25, 0.9, 0.5],
    squats: [1.2, 0.25, 1.0, 0.5],
    pullups: [1.0, 0.35, 1.3, 0.5],
    // A hold: one cycle is one turn of the timer ring.
    plank: [4, 0, 0, 0],
  }

const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2

/** Seconds a whole rep (or one timer turn) takes. */
export function repSeconds(exercise: BuiltinExercise): number {
  return REP[exercise].reduce((a, b) => a + b, 0)
}

/**
 * Phase of the rep at `seconds` into the animation: eased 0 → 1, a hold,
 * eased 1 → 0, a rest. For the plank: the linear fill of the timer ring.
 */
export function phaseAt(exercise: BuiltinExercise, seconds: number): number {
  const [go, hold, back] = REP[exercise]
  const t = seconds % repSeconds(exercise)
  if (exercise === 'plank') return t / go
  if (t < go) return ease(t / go)
  if (t < go + hold) return 1
  if (t < go + hold + back) return 1 - ease((t - go - hold) / back)
  return 0
}
