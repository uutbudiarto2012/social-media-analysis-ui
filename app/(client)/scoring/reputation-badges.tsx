'use client'

import { cn } from '@/lib/utils'

export type ReputationBadge = {
  id: string
  label: string
}

type ReputationBadgesProps = {
  title?: string
  badges: ReputationBadge[]
  className?: string
}

export function ReputationBadges({
  title = 'Sample Result',
  badges,
  className,
}: ReputationBadgesProps) {
  if (!badges.length) return null

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3',
        className
      )}
    >
      <span className="text-xl font-medium text-white">
        {title}
      </span>

      {badges.map((badge) => (
        <BadgeChip
          key={badge.id}
          label={badge.label}
        />
      ))}
    </div>
  )
}

type BadgeChipProps = {
  label: string
}

function BadgeChip({
  label,
}: BadgeChipProps) {
  return (
    <div
      className={cn(
        'rounded-full',
        'border border-zinc-700',
        'bg-zinc-950/70',
        'px-5 py-2',
        'text-base font-medium text-zinc-100',
        'transition-all duration-200',
        'hover:border-violet-500',
        'hover:bg-violet-500/10'
      )}
    >
      {label}
    </div>
  )
}