import { useState } from 'react'
import { useParams } from 'react-router'
import {
  challengeExerciseName,
  challengeHeadline,
  challengeStatus,
  daysLeft,
  daysUntilStart,
  deleteChallenge,
  endChallenge,
  gapToFirst,
  inviteUrl,
  leaveChallenge,
  teamPerDay,
  teamTotalOf,
  useChallengeSummary,
  useLeaderboard,
} from '../challenges/index.ts'
import {
  ExerciseGuideCard,
  ExerciseGuideSheet,
  InviteCodeCard,
  LeaderboardList,
} from '../components/app/index.ts'
import {
  Button,
  ButtonLink,
  Card,
  ConfirmSheet,
  Gutter,
  IconButton,
  ProgressBar,
  Screen,
  ScreenNav,
  SectionLabel,
  ShareIcon,
  Tile,
  TileGrid,
} from '../components/ui/index.ts'
import { META_KEYS, setMeta } from '../db/index.ts'
import { useT } from '../i18n/index.ts'
import { formatNumber, unitName } from '../lib/format.ts'
import { shareLink } from '../lib/share.ts'
import { useToast } from '../lib/toast.ts'
import { useNav } from '../lib/nav.ts'

export function ChallengeDetailPage() {
  const t = useT()
  const { id } = useParams()
  const nav = useNav()
  const toast = useToast()
  const { data: c, missing, loading, userId, refresh } = useChallengeSummary(id)
  const board = useLeaderboard(c?.id)
  const [confirm, setConfirm] = useState<'end' | 'delete' | 'leave' | null>(
    null,
  )
  const [busy, setBusy] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const pullRefresh = userId
    ? () => Promise.all([refresh(), board.refresh()])
    : undefined

  if (missing) {
    return (
      <Screen onRefresh={pullRefresh}>
        <ScreenNav
          title={t.challengeDetail.title}
          backLabel={t.challengeDetail.backLabel}
          onBack={() => nav.pop('/challenges')}
        />
        <Gutter className="pt-4 text-[15px] text-muted">
          {t.challengeDetail.notOnList}
        </Gutter>
      </Screen>
    )
  }
  if (!c) {
    return (
      <Screen onRefresh={pullRefresh}>
        <ScreenNav
          title={t.challengeDetail.title}
          backLabel={t.challengeDetail.backLabel}
          onBack={() => nav.pop('/challenges')}
        />
        {loading && (
          <Gutter className="pt-4 text-[15px] text-muted">
            {t.common.loading}
          </Gutter>
        )}
      </Screen>
    )
  }

  const status = challengeStatus(c)
  const rows = board.data ?? c.top
  const unit = unitName(c.unit, t)
  const isHost = userId !== null && c.creatorId === userId
  const team = c.goalType === 'team'
  const teamTotal = teamTotalOf(c, board.data)

  async function share() {
    const outcome = await shareLink({
      title: t.challengeDetail.shareTitle(c!.name),
      text: t.challengeDetail.shareText(c!.name, c!.inviteCode),
      url: inviteUrl(c!.inviteCode),
    })
    if (outcome === 'copied') toast({ message: t.challengeDetail.linkCopied })
  }

  async function logThis() {
    await setMeta(META_KEYS.lastExerciseId, c!.myExerciseId)
    nav.pop('/')
  }

  async function endNow() {
    if (busy) return
    setBusy(true)
    try {
      await endChallenge(c!.id)
      await refresh()
      setConfirm(null)
      toast({ message: t.challengeDetail.endedToast })
    } catch (err) {
      toast({
        message:
          err instanceof Error ? err.message : t.challengeDetail.couldNotEnd,
      })
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    if (busy) return
    setBusy(true)
    try {
      await deleteChallenge(c!.id)
      await refresh()
      setConfirm(null)
      toast({ message: t.challengeDetail.deletedToast })
      nav.pop('/challenges', { replace: true })
    } catch (err) {
      toast({
        message:
          err instanceof Error ? err.message : t.challengeDetail.couldNotDelete,
      })
    } finally {
      setBusy(false)
    }
  }

  async function leave() {
    if (busy) return
    setBusy(true)
    try {
      await leaveChallenge(c!.id)
      await refresh()
      setConfirm(null)
      toast({ message: t.challengeDetail.leftToast })
      nav.pop('/challenges', { replace: true })
    } catch (err) {
      toast({
        message:
          err instanceof Error ? err.message : t.challengeDetail.couldNotLeave,
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Screen onRefresh={pullRefresh}>
      <ScreenNav
        backLabel={t.challengeDetail.backLabel}
        onBack={() => nav.pop('/challenges')}
        action={
          <IconButton aria-label={t.challengeDetail.share} onClick={share}>
            <ShareIcon />
          </IconButton>
        }
        title={c.name}
      >
        <span className="text-sm text-muted">
          {challengeHeadline(c, t)}
          {c.isPublic && ` · ${t.newChallenge.public}`}
        </span>
      </ScreenNav>

      <Gutter className="pt-5">
        <TileGrid>
          {status === 'ended' ? (
            <Tile label={t.challengeDetail.ended} value="—" />
          ) : status === 'upcoming' ? (
            <Tile
              label={t.challengeDetail.startsIn}
              value={daysUntilStart(c)}
            />
          ) : (
            <Tile label={t.challengeDetail.daysLeft} value={daysLeft(c)} />
          )}
          <Tile
            label={t.challengeDetail.yourUnit(unit)}
            value={formatNumber(c.myTotal)}
          />
          {team ? (
            <Tile
              label={t.challengeDetail.toGoal}
              value={formatNumber(Math.max(0, (c.goalValue ?? 0) - teamTotal))}
              emphasis
            />
          ) : c.goalType === 'first_to' ? (
            <Tile
              label={t.challengeDetail.toGoal}
              value={formatNumber(Math.max(0, (c.goalValue ?? 0) - c.myTotal))}
              emphasis
            />
          ) : (
            <Tile
              label={
                c.myRank === 1
                  ? t.challengeDetail.lead
                  : t.challengeDetail.toFirst
              }
              value={formatNumber(
                c.myRank === 1
                  ? c.myTotal - (rows[1]?.total ?? 0)
                  : gapToFirst(c),
              )}
              emphasis
            />
          )}
        </TileGrid>
      </Gutter>

      {team && (
        <Gutter className="pt-2 pb-5">
          <TeamProgress
            total={teamTotal}
            goal={c.goalValue ?? 0}
            perDay={status === 'ended' ? 0 : teamPerDay({ ...c, teamTotal })}
            ended={status === 'ended'}
            unit={unit}
          />
        </Gutter>
      )}

      <Gutter>
        <SectionLabel className="pb-2">
          {team
            ? t.challengeDetail.contributions
            : t.challengeDetail.leaderboard}
        </SectionLabel>
        <LeaderboardList
          rows={rows}
          meId={userId}
          rowHref={(r) => `/challenges/${c.id}/members/${r.userId}`}
        />
      </Gutter>

      {c.exerciseBuiltin && (
        <Gutter className="pt-5">
          <ExerciseGuideCard
            exercise={c.exerciseBuiltin}
            onClick={() => setGuideOpen(true)}
          />
        </Gutter>
      )}

      <Gutter className="pt-5">
        <InviteCodeCard code={c.inviteCode} challengeName={c.name} />
      </Gutter>

      {isHost && (
        <Gutter className="pt-5">
          <SectionLabel>{t.challengeDetail.host}</SectionLabel>
          <div className="flex flex-col gap-2 pt-1">
            {status !== 'ended' && (
              <ButtonLink
                to={`/challenges/${c.id}/edit`}
                variant="outline"
                fullWidth
              >
                {t.challengeDetail.editChallenge}
              </ButtonLink>
            )}
            {status === 'active' && (
              <Button
                variant="outline"
                fullWidth
                onClick={() => setConfirm('end')}
              >
                {t.challengeDetail.endNow}
              </Button>
            )}
            <Button
              variant="danger"
              fullWidth
              onClick={() => setConfirm('delete')}
            >
              {t.challengeDetail.deleteChallenge}
            </Button>
          </div>
        </Gutter>
      )}

      {userId !== null && !isHost && (
        <Gutter className="pt-5">
          <Button
            variant="danger"
            fullWidth
            onClick={() => setConfirm('leave')}
          >
            {t.challengeDetail.leaveChallenge}
          </Button>
        </Gutter>
      )}

      <div className="flex-1" />

      {status !== 'ended' && (
        <Gutter className="pt-6 pb-5">
          <Button size="lg" fullWidth onClick={logThis}>
            {t.challengeDetail.logExercise(challengeExerciseName(c, t))}
          </Button>
        </Gutter>
      )}

      <ExerciseGuideSheet
        exercise={c.exerciseBuiltin}
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
      />
      <ConfirmSheet
        open={confirm === 'end'}
        title={t.challengeDetail.endTitle}
        message={t.challengeDetail.endMessage(c.name)}
        confirmLabel={
          busy ? t.challengeDetail.ending : t.challengeDetail.endConfirm
        }
        onConfirm={endNow}
        onClose={() => !busy && setConfirm(null)}
      />
      <ConfirmSheet
        open={confirm === 'delete'}
        title={t.challengeDetail.deleteTitle}
        message={t.challengeDetail.deleteMessage(c.name, c.memberCount)}
        confirmLabel={
          busy ? t.challengeDetail.deleting : t.challengeDetail.deleteChallenge
        }
        destructive
        onConfirm={remove}
        onClose={() => !busy && setConfirm(null)}
      />
      <ConfirmSheet
        open={confirm === 'leave'}
        title={t.challengeDetail.leaveTitle}
        message={t.challengeDetail.leaveMessage(c.name, c.inviteCode)}
        confirmLabel={
          busy ? t.challengeDetail.leaving : t.challengeDetail.leaveChallenge
        }
        destructive
        onConfirm={leave}
        onClose={() => !busy && setConfirm(null)}
      />
    </Screen>
  )
}

/** A team goal: everyone's total against the goal, and what it still takes. */
function TeamProgress({
  total,
  goal,
  perDay,
  ended,
  unit,
}: {
  total: number
  goal: number
  perDay: number
  ended: boolean
  unit: string
}) {
  const t = useT()
  const reached = total >= goal
  const note = reached
    ? t.challengeDetail.teamReached
    : ended
      ? t.challenges.missed
      : perDay > 0
        ? t.challengeDetail.teamPerDay(formatNumber(perDay), unit)
        : null
  return (
    <Card className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-medium text-muted">
          {t.challenges.team}
        </span>
        <span className="text-[15px] font-semibold tabular-nums">
          {formatNumber(total)} / {formatNumber(goal)}
        </span>
      </div>
      <ProgressBar
        value={total}
        max={goal || 1}
        aria-label={t.challenges.teamProgress}
      />
      {note && (
        <span
          className={
            reached
              ? 'text-[13px] font-medium text-accent-text'
              : 'text-[13px] text-muted'
          }
        >
          {note}
        </span>
      )}
    </Card>
  )
}
