import { useEffect, useState, useSyncExternalStore } from 'react'
import type { BuiltinExercise } from '../../db/index.ts'
import { cn } from '../../lib/cn.ts'
import {
  BAR_Y,
  FLOOR_Y,
  FRAMES,
  HEAD_R,
  PULL_HAND,
  SQUAT_DEPTH_Y,
  phaseAt,
  poseAt,
  type Point,
  type Pose,
} from './exerciseFigure.ts'

export interface ExerciseFigureProps {
  exercise: BuiltinExercise
  /** Loop the rep. Off, or with reduced motion, it holds the key position. */
  animate?: boolean
  /**
   * Draw the teaching aids: the faint start and end positions, the
   * direction arrow and the check at the point where a rep counts. Off for
   * thumbnails.
   */
  detail?: boolean
  className?: string
}

type Segment = 'torso' | 'upperArm' | 'forearm' | 'thigh' | 'shin'

/** Stroke width of each body part: a figure with some volume. */
const WIDTH = {
  torso: 12,
  upperArm: 6.5,
  forearm: 5.5,
  thigh: 9,
  shin: 7,
  foot: 5,
}

/** The muscles doing the work, tinted in the accent colour. */
const WORKING: Record<BuiltinExercise, Segment[]> = {
  pushups: ['torso', 'upperArm'],
  squats: ['thigh'],
  pullups: ['upperArm', 'torso'],
  plank: ['torso'],
}

/** The far arm and leg sit a little up and back, for depth. */
const FAR: Point = [4, -3]

/**
 * The joint that travels, and which side of it the direction arrow goes:
 * +1 in front of the figure, -1 behind.
 */
const MOVER: Record<
  Exclude<BuiltinExercise, 'plank'>,
  { joint: keyof Pose; side: 1 | -1 }
> = {
  pushups: { joint: 'shoulder', side: 1 },
  squats: { joint: 'hip', side: -1 },
  pullups: { joint: 'shoulder', side: 1 },
}

const REDUCED = '(prefers-reduced-motion: reduce)'

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  )
}

/** Seconds since mount, updated every frame while `running`. */
function useClock(running: boolean): number {
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    if (!running) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      setSeconds((now - start) / 1000)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running])
  return seconds
}

const pts = (...points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
const shift = ([x, y]: Point, [dx, dy]: Point): Point => [x + dx, y + dy]

/**
 * A side-view figure doing the exercise, in the text colour, with the
 * working muscles in the accent. With `detail`, faint outlines show where
 * the rep starts and ends, an arrow shows which way the body is moving,
 * and a check appears where a rep counts. Decorative: the guide's text
 * says the same.
 */
export function ExerciseFigure({
  exercise,
  animate = true,
  detail = true,
  className,
}: ExerciseFigureProps) {
  const reduced = useReducedMotion()
  const running = animate && !reduced
  const seconds = useClock(running)
  const p = running ? phaseAt(exercise, seconds) : 1
  const pose = poseAt(exercise, p)
  const [x, y, w, h] = FRAMES[exercise]
  const working = new Set(WORKING[exercise])
  const onFloor = exercise !== 'pullups'

  // Which way the body is going right now: +1 towards the far end.
  const direction = running
    ? Math.sign(phaseAt(exercise, seconds + 0.06) - p)
    : 0

  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      className={cn('block w-full', className)}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {onFloor ? (
        <>
          <line
            x1={x}
            x2={x + w}
            y1={FLOOR_Y + 3}
            y2={FLOOR_Y + 3}
            className="stroke-border-strong"
            strokeWidth={1.5}
            opacity={0.6}
          />
          <Shadow pose={pose} />
        </>
      ) : (
        <PullupBar />
      )}

      {detail && exercise !== 'plank' && (
        <g className="stroke-fg" opacity={0.13} strokeWidth={3}>
          <Outline pose={poseAt(exercise, 0)} />
          <Outline pose={poseAt(exercise, 1)} />
        </g>
      )}

      {exercise === 'squats' && (
        <line
          x1={pose.hip[0] - 18}
          x2={pose.ankle[0] + 34}
          y1={SQUAT_DEPTH_Y}
          y2={SQUAT_DEPTH_Y}
          className="stroke-accent-text"
          strokeWidth={1.5}
          strokeDasharray="3 4"
          opacity={0.35 + 0.65 * p}
        />
      )}
      {(exercise === 'pushups' || exercise === 'plank') && (
        <BodyLine from={pose.ankle} to={pose.head} />
      )}

      <Body pose={pose} working={working} />

      {exercise === 'plank'
        ? detail && <HoldRing p={running ? p : 1} />
        : detail && (
            <Cue
              at={pose[MOVER[exercise].joint]}
              side={MOVER[exercise].side}
              direction={direction}
              // Pull-ups move up towards the far end; the others go down.
              down={(exercise === 'pullups' ? -1 : 1) * direction > 0}
              counted={p > 0.97}
            />
          )}
    </svg>
  )
}

/** Hand to toe as one thin line: the faint start and end positions. */
function Outline({ pose }: { pose: Pose }) {
  return (
    <>
      <polyline
        points={pts(
          pose.hand,
          pose.elbow,
          pose.shoulder,
          pose.hip,
          pose.knee,
          pose.ankle,
          pose.toe,
        )}
      />
      <circle cx={pose.head[0]} cy={pose.head[1]} r={HEAD_R - 1} />
    </>
  )
}

/** The figure: far limbs faded, then torso, near limbs and head. */
function Body({ pose, working }: { pose: Pose; working: Set<Segment> }) {
  const far = (pt: Point) => shift(pt, FAR)
  const limb = (seg: Segment, a: Point, b: Point, faded = false) => (
    <g key={`${seg}${faded ? '-far' : ''}`}>
      <line
        x1={a[0]}
        y1={a[1]}
        x2={b[0]}
        y2={b[1]}
        className="stroke-fg"
        strokeWidth={WIDTH[seg]}
      />
      {working.has(seg) && (
        <line
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          className="stroke-accent-text"
          strokeWidth={WIDTH[seg] - (seg === 'torso' ? 5 : 3)}
        />
      )}
    </g>
  )

  return (
    <>
      <g opacity={0.38}>
        {limb('thigh', far(pose.hip), far(pose.knee), true)}
        {limb('shin', far(pose.knee), far(pose.ankle), true)}
        <Foot from={far(pose.ankle)} to={far(pose.toe)} />
        {limb('upperArm', far(pose.shoulder), far(pose.elbow), true)}
        {limb('forearm', far(pose.elbow), far(pose.hand), true)}
      </g>
      {limb('thigh', pose.hip, pose.knee)}
      {limb('shin', pose.knee, pose.ankle)}
      <Foot from={pose.ankle} to={pose.toe} />
      {limb('torso', pose.hip, pose.shoulder)}
      {limb('upperArm', pose.shoulder, pose.elbow)}
      {limb('forearm', pose.elbow, pose.hand)}
      <circle cx={pose.hand[0]} cy={pose.hand[1]} r={3.4} className="fill-fg" />
      <circle
        cx={pose.head[0]}
        cy={pose.head[1]}
        r={HEAD_R}
        className="fill-fg"
      />
    </>
  )
}

function Foot({ from, to }: { from: Point; to: Point }) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      className="stroke-fg"
      strokeWidth={WIDTH.foot}
    />
  )
}

/** A soft shadow under the body that shrinks as it rises off the floor. */
function Shadow({ pose }: { pose: Pose }) {
  const xs = [pose.hand[0], pose.toe[0], pose.head[0], pose.hip[0]]
  const left = Math.min(...xs)
  const right = Math.max(...xs)
  const lift = Math.max(0, FLOOR_Y - pose.hip[1])
  return (
    <ellipse
      cx={(left + right) / 2}
      cy={FLOOR_Y + 3}
      rx={(right - left) / 2 + 6}
      ry={3.5}
      className="fill-fg"
      opacity={Math.max(0.05, 0.14 - lift / 600)}
    />
  )
}

/** The bar on two posts, seen from the side. */
function PullupBar() {
  const [hx] = PULL_HAND
  return (
    <g className="stroke-border-strong">
      <line
        x1={hx - 40}
        x2={hx - 40}
        y1={BAR_Y}
        y2={150}
        strokeWidth={3}
        opacity={0.45}
      />
      <line
        x1={hx + 40}
        x2={hx + 40}
        y1={BAR_Y}
        y2={150}
        strokeWidth={3}
        opacity={0.45}
      />
      <line x1={hx - 46} x2={hx + 46} y1={BAR_Y} y2={BAR_Y} strokeWidth={4} />
    </g>
  )
}

/** Dashed accent line just above the back, from heels to head. */
function BodyLine({ from, to }: { from: Point; to: Point }) {
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const d = Math.hypot(dx, dy) || 1
  // The normal pointing up, away from the floor.
  const nx = dy / d
  const ny = -dx / d
  const off = HEAD_R + 5
  return (
    <line
      x1={from[0] + nx * off}
      y1={from[1] + ny * off}
      x2={to[0] + nx * off}
      y2={to[1] + ny * off}
      className="stroke-accent-text"
      strokeWidth={1.5}
      strokeDasharray="3 4"
    />
  )
}

/**
 * Beside the moving joint: an arrow while the body travels, a check while
 * it holds the position where a rep counts.
 */
function Cue({
  at,
  side,
  direction,
  down,
  counted,
}: {
  at: Point
  side: 1 | -1
  direction: number
  down: boolean
  counted: boolean
}) {
  const cx = at[0] + side * 24
  const cy = at[1] - 4
  if (counted) {
    return (
      <g>
        <circle cx={cx} cy={cy} r={7} className="fill-accent-text" />
        <path
          d={`M${cx - 3.2} ${cy + 0.2}l2.2 2.3 4.2-4.6`}
          className="stroke-bg"
          strokeWidth={1.8}
        />
      </g>
    )
  }
  if (direction === 0) return null
  const tip = down ? 1 : -1
  return (
    <g className="stroke-accent-text" strokeWidth={2.2}>
      <line x1={cx} x2={cx} y1={cy - tip * 8} y2={cy + tip * 8} />
      <path
        d={`M${cx - 4.5} ${cy + tip * 3.5}L${cx} ${cy + tip * 8}L${cx + 4.5} ${cy + tip * 3.5}`}
      />
    </g>
  )
}

/** A timer ring that fills over one cycle: the plank is a hold. */
function HoldRing({ p }: { p: number }) {
  const r = 7
  const c = 2 * Math.PI * r
  const [cx, cy] = [72, 84]
  return (
    <g transform={`rotate(-90 ${cx} ${cy})`}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        className="stroke-border"
        strokeWidth={2.5}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        className="stroke-accent-text"
        strokeWidth={2.5}
        strokeDasharray={c}
        strokeDashoffset={c * (1 - p)}
      />
    </g>
  )
}
