'use client'
import { cn } from '@/lib/utils';
import { Icon as Iconify } from '@iconify-icon/react';

type TIconify = {
  icon: string
  className?: string
}
export function Icon({ icon, className }: TIconify) {
  return (
    <>
      <Iconify className={cn(
        className
      )} icon={icon} />
    </>
  );
}