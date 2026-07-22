'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type CircularProgressProps = {
  value: number
  max?: number

  size?: number
  strokeWidth?: number

  color?: string
  trackColor?: string

  showValue?: boolean
  showMax?: boolean

  label?: string

  className?: string
}

export function CircularProgress({
  value,
  max = 100,

  size = 260,
  strokeWidth = 18,

  color = '#F59E0B',
  trackColor = '#F3F4F6',

  showValue = true,
  showMax = true,

  label,

  className,
}: CircularProgressProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgress(value)
    }, 150)

    return () => clearTimeout(timeout)
  }, [value])

  const normalized = Math.min(Math.max(progress, 0), max)

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  const offset =
    circumference -
    (normalized / max) * circumference

  return (
    <div
      className={cn(
        'relative flex items-center justify-center',
        className
      )}
      style={{
        width: size,
        height: size,
      }}
    >
      <svg
        width={size}
        height={size}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition:
              'stroke-dashoffset .8s ease',
          }}
        />
      </svg>

      {(showValue || label) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {showValue && (
            <>
              <div className="text-6xl font-bold tracking-tight">
                {normalized}
              </div>

              {showMax && (
                <div className="text-muted-foreground text-2xl">
                  / {max}
                </div>
              )}
            </>
          )}

          {label && (
            <span className="text-muted-foreground mt-2 text-sm">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  )
}