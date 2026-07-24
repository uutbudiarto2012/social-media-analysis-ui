'use client'

import { VariantProps } from "class-variance-authority"
import { Button, buttonVariants } from "./ui/button"


type BtnConnectXProps = {
  label: string
  size?: VariantProps<typeof buttonVariants>['size']
  variant?: VariantProps<typeof buttonVariants>['variant']
  className?: string
  disabled?: boolean
}
export default function BtnConnectX(props: BtnConnectXProps) {
  const connect = () => {
    window.location.href = "/api/x/login"
  }
  return (
    <Button
      disabled={props.disabled}
      size={props.size}
      className={props.className}
      variant={props.variant}
      onClick={connect}
    >
      {props.label || "Connect"}
    </Button>
  )
}
