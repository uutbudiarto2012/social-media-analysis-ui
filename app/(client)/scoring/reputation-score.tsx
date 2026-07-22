'use client'

import { CircularProgress } from './circular-progress'
import { cn } from '@/lib/utils'

type ReputationScoreProps = {
  score: number
  maxScore?: number

  level: string
  description?: string

  confidence?: number

  color?: string

  className?: string
}

export function ReputationScore({
  score,
  maxScore = 100,

  level,
  description,
  confidence,

  color = '#F59E0B',

  className,
}: ReputationScoreProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-8',
        className
      )}
    >
      <CircularProgress
        value={score}
        max={maxScore}
        color={color}
        size={180}
        strokeWidth={16}
      />

      <div className="space-y-4 text-center max-w-xl">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold">
            {level}
          </h2>

          {confidence !== undefined && (
            <p className="text-muted-foreground text-sm">
              Confidence Score:{" "}
              <span className="font-semibold">
                {confidence}%
              </span>
            </p>
          )}
        </div>

        {description && (
          <p className="text-muted-foreground leading-7">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}