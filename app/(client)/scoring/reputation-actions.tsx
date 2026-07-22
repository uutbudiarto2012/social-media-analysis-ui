'use client'

import { Wallet, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ReputationActionsProps = {
  walletConnected?: boolean
  xConnected?: boolean

  loadingWallet?: boolean
  loadingX?: boolean

  onConnectWallet?: () => void
  onConnectX?: () => void

  className?: string
}

export function ReputationActions({
  walletConnected = false,
  xConnected = false,

  loadingWallet = false,
  loadingX = false,

  onConnectWallet,
  onConnectX,

  className,
}: ReputationActionsProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 md:grid-cols-2',
        className
      )}
    >
      <Button
        size="lg"
        onClick={onConnectWallet}
        disabled={loadingWallet || walletConnected}
        className={cn(
          'h-16 rounded-3xl text-lg font-semibold',
          'bg-linear-to-r from-indigo-500 via-violet-500 to-indigo-600',
          'hover:opacity-90'
        )}
      >
        <Wallet className="mr-2 h-5 w-5" />

        {walletConnected
          ? 'Wallet Connected'
          : 'Connect Wallet'}
      </Button>

      <Button
        size="lg"
        variant="secondary"
        onClick={onConnectX}
        disabled={!walletConnected || loadingX || xConnected}
        className={cn(
          'h-16 rounded-3xl text-lg font-semibold',
          walletConnected
            ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
            : 'bg-[#4338CA]/70 text-zinc-400'
        )}
      >
        <XCircle className="mr-2 h-5 w-5" />

        {xConnected
          ? 'X Connected'
          : 'Connect X'}
      </Button>
    </div>
  )
}