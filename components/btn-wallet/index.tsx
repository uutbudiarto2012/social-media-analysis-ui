'use client'
import { useAppKit, useAppKitAccount } from '@reown/appkit/react';
import { Button, buttonVariants } from '../ui/button';
import { ConnectedButton } from './connected-button';

import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils';
type ConnectButtonProps = {
  size?: VariantProps<typeof buttonVariants>['size']
  variant?: VariantProps<typeof buttonVariants>['variant']
  className?: string
  disabled?: boolean
}

export default function ConnectButton({
  size = 'lg',
  variant,
  className,
  disabled,
}: ConnectButtonProps) {
  const { open } = useAppKit()
  const { isConnected, address } = useAppKitAccount()
  return (
    <>
      {isConnected && address ? (
        <ConnectedButton
          size={size}
          disabled={disabled}
          className={className}
          variant={variant}
          address={address}
        />
      ) : (
        <Button
          disabled={disabled}
          size={size}
          className={cn(className)}
          variant={variant}
          onClick={() => open()}>
          Connect Wallet
        </Button>
      )}
    </>
  )
}