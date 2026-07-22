'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

import { ReputationBadge } from './reputation-badges'
import { ReputationScore } from './reputation-score'

type ReputationCardProps = {
  title?: string

  score: number
  level: string

  description?: string
  confidence?: number

  badges: ReputationBadge[]

  color?: string

  className?: string
}

export function ReputationCard({
  title = 'Reputation Analysis',
  score,
  level,
  description,
  confidence,
  color = '#F59E0B',
  className,
}: ReputationCardProps) {
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(false)
  const [inspected, setInspected] = useState(false)

  const handleInspect = () => {
    if (!username.trim()) return

    setLoading(true)
    setInspected(false)

    setTimeout(() => {
      setLoading(false)
      setInspected(true)
    }, 2000)
  }

  return (
    <div
      className={cn(
        'rounded-3xl border p-8 md:p-10 space-y-8',
        className
      )}
    >
      <div className="flex gap-2">
        <Input
          placeholder="@username or account"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
        />

        <Button
          onClick={handleInspect}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Inspect'}
        </Button>
      </div>

      {loading ? (
        <div className="space-y-8">
          <Skeleton className="h-10 w-72" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-10/12" />
          </div>

          <div className="flex justify-center">
            <Skeleton className="h-64 w-64 rounded-full" />
          </div>

          <div className="space-y-3">
            <Skeleton className="mx-auto h-8 w-52" />
            <Skeleton className="mx-auto h-4 w-40" />
            <Skeleton className="mx-auto h-4 w-80" />
            <Skeleton className="mx-auto h-4 w-72" />
          </div>
        </div>
      ) : !inspected ? (
        <div className="rounded-2xl border border-dashed py-20 text-center">
          <h3 className="text-2xl font-semibold">
            AI Reputation Inspector
          </h3>

          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Enter an X username and click{' '}
            <span className="font-medium text-foreground">
              Inspect
            </span>{' '}
            to generate an AI-powered reputation analysis, discover creator
            credibility, audience alignment, and partnership opportunities.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            <h2 className="text-3xl font-bold">
              {title}
            </h2>

            <p className="leading-7 text-muted-foreground">
              This account consistently contributes to conversations about
              Web3, blockchain, and cryptocurrency, with a particular emphasis
              on Bitcoin and Ethereum. Their audience is highly aligned with
              digital asset and blockchain topics, making them a strong
              candidate for promoting token launches, increasing project
              awareness, and supporting strategic Web3 marketing campaigns.
            </p>
          </div>

          <ReputationScore
            score={score}
            level={level}
            confidence={confidence}
            description={description}
            color={color}
          />
        </>
      )}
    </div>
  )
}