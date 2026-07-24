'use client'

import { Button, buttonVariants } from "@/components/ui/button"
import { cn, cutString } from "@/lib/utils"
import { useAppKit } from "@reown/appkit/react"
import { VariantProps } from "class-variance-authority"
import { Wallet } from "lucide-react"

type ConnectedButtonProps = {
  address: string
  size?: VariantProps<typeof buttonVariants>['size']
  variant?: VariantProps<typeof buttonVariants>['variant']
  className?: string
  disabled?: boolean
}
export function ConnectedButton(props: ConnectedButtonProps) {
  const { open } = useAppKit()
  function handleDisconnect() {
    open()
  }

  return (
    <Button
      disabled={props.disabled}
      onClick={handleDisconnect}
      size={props.size}
      variant={props.variant}
      className={cn(props.className)}>
      <Wallet />
      {cutString(props.address, 4)}
    </Button>
  )
}
