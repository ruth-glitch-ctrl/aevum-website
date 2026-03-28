'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

export type PanelId =
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'about'
  | 'careers'
  | 'press'
  | 'contact'
  | null

interface PanelContextType {
  activePanel: PanelId
  openPanel: (id: Exclude<PanelId, null>) => void
  closePanel: () => void
}

const PanelContext = createContext<PanelContextType>({
  activePanel: null,
  openPanel: () => {},
  closePanel: () => {},
})

export function PanelProvider({ children }: { children: ReactNode }) {
  const [activePanel, setActivePanel] = useState<PanelId>(null)
  const openPanel  = useCallback((id: Exclude<PanelId, null>) => setActivePanel(id), [])
  const closePanel = useCallback(() => setActivePanel(null), [])

  return (
    <PanelContext.Provider value={{ activePanel, openPanel, closePanel }}>
      {children}
    </PanelContext.Provider>
  )
}

export const usePanel = () => useContext(PanelContext)
