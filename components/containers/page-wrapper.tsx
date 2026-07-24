import { cn } from '@/lib/utils';
import React from 'react'

export default function PageWrapper({
  classWrapper,
  children,
}: Readonly<{
  children: React.ReactNode;
  classWrapper?: string;
}>) {
  return (
    <div className={cn(
      'container mx-auto py-3 md:py-12 px-2 min-h-[60vh]', classWrapper
    )}>
      {children}
    </div>
  )
}