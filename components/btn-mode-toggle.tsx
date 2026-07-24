"use client"

import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import { Icon } from "./icon"

export function BtnModeToggle() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <Button variant={'outline'} size="icon" className="shrink-0" onClick={toggleTheme}>
      <Icon className='dark:block hidden' icon='ri:sun-fill' />
      <Icon className='block dark:hidden' icon='material-symbols-light:clear-night' />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
