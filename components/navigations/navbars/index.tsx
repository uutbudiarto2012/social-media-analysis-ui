'use client'
import { QrCode } from 'lucide-react';
import Link from "next/link";
import { DrawerMenu } from './drawer-menu';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { BtnModeToggle } from '@/components/btn-mode-toggle';
export default function MainNavbar() {
  const pathname = usePathname()
  return (
    <nav className="fixed w-full top-0 z-20 backdrop-blur-2xl">
      <div className="container mx-auto h-16 flex items-center px-2">
        <div className="w-56">
          <Link href={'/'} className="flex items-center gap-2">
            <QrCode/>
            <h3 className="text-lg md:text-2xl font-semibold">
              <span>Socmed</span> <span>Analytics</span>
            </h3>
          </Link>
        </div>
        <div className="flex-1 flex justify-end">
          <div className="lg:hidden gap-12">
            <DrawerMenu />
          </div>
          <div className="hidden lg:flex gap-12">
            <Link className={cn(
              pathname === '/candidate' && 'text-sky-400 font-semibold'
            )} href={'/candidate'}>Find Candidate</Link>
            <Link className={cn(
              pathname === '/recomendation' && 'text-sky-400 font-semibold'
            )} href={'/recomendation'}>Recomendation</Link>
            <Link className={cn(
              pathname === '/inspect-account' && 'text-sky-400 font-semibold'
            )} href={'/inspect-account'}>Inspect Account</Link>
            <BtnModeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
