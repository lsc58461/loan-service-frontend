import type { Metadata } from 'next'
import { ReactNode } from 'react'

import { cn } from '@/shared/utils/cn'

import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Loan Service',
  description: 'Loan Service',
}

interface IRootLayoutProps {
  children: ReactNode
}

function RootLayout({ children }: Readonly<IRootLayoutProps>) {
  return (
    <html lang="ko">
      <body className={cn('antialiased')}>{children}</body>
    </html>
  )
}

export default RootLayout
