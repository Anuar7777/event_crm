'use client'

import React from 'react'
import { LanguageProvider, LanguageToggle } from '@/app/providers/language'

export function AppShell({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen">
        <div className="pointer-events-auto fixed right-4 top-4 z-50">
          <LanguageToggle />
        </div>
        {children}
      </div>
    </LanguageProvider>
  )
}

