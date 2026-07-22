import { QrCode } from 'lucide-react';
import Link from "next/link";
import { DrawerMenu } from './drawer-menu';
export default function MainNavbar() {
  return (
    <nav className="fixed w-full top-0 z-20 backdrop-blur-2xl">
      <div className="container mx-auto h-16 flex items-center px-2">
        <div className="flex-1">
          <Link href={'/'} className="flex items-center gap-2">
            <QrCode />
            <h3 className="text-lg md:text-2xl font-semibold">Socmed Analytics</h3>
          </Link>
        </div>
        <div className="flex-1 flex justify-end">
          <div className="lg:hidden gap-12">
            <DrawerMenu />
          </div>
          <div className="hidden lg:flex gap-12">
            <Link className='text-sm' href={'/candidate'}>Find Candidate</Link>
            <Link className='text-sm' href={'/recomendation'}>Recomendation</Link>
            <Link className='text-sm' href={'/scoring'}>Inspect Account</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
