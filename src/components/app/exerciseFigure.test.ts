import { describe, expect, it } from 'vitest'
import { BUILTIN_EXERCISES } from '../../db/builtins.ts'
import {
  BAR_Y,
  FLOOR_Y,
  FRAMES,
  HEAD_R,
  SEG,
  bend,
  phaseAt,
  poseAt,
  repSeconds,
  type Point,
} from './exerciseFigure.ts'

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])
const PHASES = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1]

describe('bend', () => {
  it('reaches a target in range with both bones at length', () => {
    const { joint, end } = bend([0, 0], [20, 10], 20, 19)
    expect(dist([0, 0], joint)).toBeCloseTo(20)
    expect(dist(joint, end)).toBeCloseTo(19)
    expect(end[0]).toBeCloseTo(20)
    expect(end[1]).toBeCloseTo(10)
  })

  it('stops short of a target out of reach', () => {
    const { joint, end } = bend([0, 0], [100, 0], 20, 19)
    expect(dist([0, 0], joint)).toBeCloseTo(20)
    expect(end[0]).toBeCloseTo(39)
  })
})

describe.each(BUILTIN_EXERCISES)('%s figure', (exercise) => {
  const poses = PHASES.map((p) => poseAt(exercise, p))

  it('keeps every segment its length through the rep', () => {
    for (const pose of poses) {
      expect(dist(pose.shoulder, pose.elbow)).toBeCloseTo(SEG.upperArm, 3)
      expect(dist(pose.elbow, pose.hand)).toBeCloseTo(SEG.forearm, 3)
      expect(dist(pose.shoulder, pose.hip)).toBeCloseTo(SEG.torso, 3)
      expect(dist(pose.hip, pose.knee)).toBeCloseTo(SEG.thigh, 3)
      expect(dist(pose.knee, pose.ankle)).toBeCloseTo(SEG.shin, 3)
      expect(dist(pose.shoulder, pose.head)).toBeCloseTo(SEG.neck, 3)
    }
  })

  it('stays inside its frame and above the floor', () => {
    const [x, y, w, h] = FRAMES[exercise]
    // Pull-ups hang from a bar; the rest stand on the floor.
    const bottom = exercise === 'pullups' ? y + h : FLOOR_Y + 0.01
    for (const pose of poses) {
      for (const [px, py] of Object.values(pose)) {
        expect(px).toBeGreaterThanOrEqual(x)
        expect(px).toBeLessThanOrEqual(x + w)
        expect(py).toBeGreaterThanOrEqual(y)
        expect(py).toBeLessThanOrEqual(Math.min(y + h, bottom))
      }
      expect(pose.head[1] - HEAD_R).toBeGreaterThanOrEqual(y)
      expect(pose.head[1] + HEAD_R).toBeLessThanOrEqual(bottom)
    }
  })

  it('plants hands and feet where the exercise needs them', () => {
    const first = poses[0]
    for (const pose of poses) {
      if (exercise !== 'pullups') {
        expect(pose.ankle[0]).toBeCloseTo(first.ankle[0])
        expect(pose.ankle[1]).toBeCloseTo(first.ankle[1])
      }
      if (exercise !== 'squats') {
        expect(pose.hand[0]).toBeCloseTo(first.hand[0], 3)
        expect(pose.hand[1]).toBeCloseTo(first.hand[1], 3)
      }
    }
  })
})

describe('reps', () => {
  it('pushups go down to a fist above the floor', () => {
    expect(poseAt('pushups', 1).shoulder[1]).toBeCloseTo(FLOOR_Y - 14)
    expect(poseAt('pushups', 0).hand[1]).toBeCloseTo(FLOOR_Y)
  })

  it('squats bring the thighs level at the bottom', () => {
    const { hip, knee } = poseAt('squats', 1)
    expect(hip[1]).toBeCloseTo(knee[1])
  })

  it('pull-ups bring the chin over the bar', () => {
    const { head } = poseAt('pullups', 1)
    expect(head[1] + HEAD_R).toBeLessThanOrEqual(BAR_Y + 1)
    expect(poseAt('pullups', 0).head[1]).toBeGreaterThan(BAR_Y + HEAD_R)
  })

  it('loops a rep: start, far end, back to start', () => {
    for (const exercise of ['pushups', 'squats', 'pullups'] as const) {
      expect(phaseAt(exercise, 0)).toBe(0)
      expect(phaseAt(exercise, repSeconds(exercise) - 0.01)).toBe(0)
      expect(
        Math.max(...[0.5, 1, 1.2, 1.5].map((s) => phaseAt(exercise, s))),
      ).toBe(1)
    }
  })
})
