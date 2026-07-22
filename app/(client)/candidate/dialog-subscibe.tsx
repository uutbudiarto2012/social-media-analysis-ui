import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { toast } from "sonner"

export function DialogSubscribe() {
  const [open, setOpen] = useState(false)
  function handleUpgrade() {
    toast.success('Sample Message', {
      description: 'Your subscription is now active. You can now explore the full list of relevant X accounts and access all premium insights.'
    })
    setOpen(false)
  }
  return (
    <AlertDialog onOpenChange={()=>setOpen(!open)} open={open}>
      <AlertDialogTrigger render={<Button>Show more account...</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Unlock More Accounts</AlertDialogTitle>
          <AlertDialogDescription>
            You&lsquo;ve reached the preview limit. Subscribe to unlock the full list of social media accounts, discover more creators, and access deeper insights.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleUpgrade}>Upgrade Account</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
