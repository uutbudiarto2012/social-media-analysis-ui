'use client'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { XUser } from "@/types/twitter"
import Link from "next/link"

type BtnDisConnectXProps = {
  disconnect: () => void,
  user?: XUser | null
  loading?: boolean
  className?: string,
}
export function BtnDisConnectX(props: BtnDisConnectXProps) {
  return (
    <Dialog>
      <form className={cn(props.className)}>
        <DialogTrigger render={
          <Button
            disabled={props?.loading}
            variant={'primary'}
            className={cn(props?.className, 'w-full')}
          >
            {props.user?.name}
          </Button>
        } />
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Account</DialogTitle>
            <DialogDescription>
              Account Detail Connected.
            </DialogDescription>
          </DialogHeader>
          <div>
            <div className="flex items-center gap-2">
              <div className="w-20 shrink-0">Name</div>
              <div>:</div>
              <div className="flex-1">{props?.user?.name}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-20 shrink-0">Username</div>
              <div>:</div>
              <div className="flex-1">{props?.user?.username}</div>
            </div>
            <div className="mt-6 flex items-center justify-end gap-2">
              <Button  size={'lg'}
                className="rounded-2xl min-w-32"
                variant={'outline'}
                render={
                  <Link href={`https://x.com/${props.user?.username}`} target="_blank" rel="noopener noreferrer">View Account</Link>

                }
              />
              <Button onClick={props.disconnect} size={'lg'} variant={'primary'} className="min-w-32">Disconnect</Button>
            </div>
          </div>
        </DialogContent>
      </form>
    </Dialog>
  )
}
