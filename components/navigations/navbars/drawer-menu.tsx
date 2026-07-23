'use client'
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet"
import Link from "next/link"
import { useState } from "react"

export function DrawerMenu() {
  const [open, setOpen] = useState(false)
  function onOpenChange() {
    setOpen(false)
  }
  return (
    <Sheet onOpenChange={() => setOpen(!open)} open={open}>
      <SheetTrigger render={<Button variant="outline" size={'icon'}>
        <Icon className="text-xl" icon="material-symbols:menu-rounded" />
      </Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <div className="px-3 flex flex-col space-y-6">
          <Link onClick={onOpenChange} className='text-sm' href={'/candidate'}>Find Candidate</Link>
          <Link onClick={onOpenChange} className='text-sm' href={'/recomendation'}>Recomendation</Link>
          <Link onClick={onOpenChange} className='text-sm' href={'/inspect-account'}>Inspect Account</Link>
        </div>
      </SheetContent>
    </Sheet>
  )
}
