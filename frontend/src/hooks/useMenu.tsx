import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react'

type MenuContextValue = {
  dashboardDrawer: boolean
  headerDrawer: boolean
  setDashboardStatus: (open: boolean) => void
  setHeaderDrawer: (open: boolean) => void
  toggleDashboardDrawer: () => void
  toggleHeaderDrawer: () => void
}

const MenuContext = createContext<MenuContextValue | null>(null)

type MenuProviderProps = {
  children: ReactNode
}

export function MenuProvider({ children }: MenuProviderProps): ReactElement {
  const [dashboardDrawer, setDashboardDrawer] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches
  )
  const [headerDrawer, setHeaderDrawer] = useState(false)

  useEffect(() => {
    const desktopViewport = window.matchMedia('(min-width: 640px)')
    const handleViewportChange = (event: MediaQueryListEvent) => {
      setDashboardDrawer(event.matches)
    }

    desktopViewport.addEventListener('change', handleViewportChange)
    return () => desktopViewport.removeEventListener('change', handleViewportChange)
  }, [])

  const setDashboardStatus = useCallback((open: boolean) => {
    setDashboardDrawer(open)
  }, [])

  const updateHeaderDrawer = useCallback((open: boolean) => {
    setHeaderDrawer(open)
  }, [])

  const toggleDashboardDrawer = useCallback(() => {
    setDashboardDrawer((open) => !open)
  }, [])

  const toggleHeaderDrawer = useCallback(() => {
    setHeaderDrawer((open) => !open)
  }, [])

  const value = useMemo<MenuContextValue>(
    () => ({
      dashboardDrawer,
      headerDrawer,
      setDashboardStatus,
      setHeaderDrawer: updateHeaderDrawer,
      toggleDashboardDrawer,
      toggleHeaderDrawer,
    }),
    [
      dashboardDrawer,
      headerDrawer,
      setDashboardStatus,
      updateHeaderDrawer,
      toggleDashboardDrawer,
      toggleHeaderDrawer,
    ]
  )

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
}

export default function useMenu(): MenuContextValue {
  const context = useContext(MenuContext)

  if (!context) {
    throw new Error('useMenu must be used within MenuProvider')
  }

  return context
}
