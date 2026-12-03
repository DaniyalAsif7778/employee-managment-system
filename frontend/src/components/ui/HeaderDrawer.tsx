import Button from './Button.js'
import useMenu from '../../hooks/useMenu.js'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'

type HeaderDrawerProps = {
  className?: string
}

const HeaderDrawer = ({ className = '' }: HeaderDrawerProps) => {
  const { dashboardDrawer, toggleDashboardDrawer } = useMenu()

  return (
    <Button
      type="button"
      onClick={toggleDashboardDrawer}
      className={`grid size-9 shrink-0 place-items-center rounded-lg text-[#b6b9c0] transition-colors hover:bg-[#171717] hover:text-white focus-visible:outline-2 focus-visible:outline-[#009f8e] ${className}`}
      aria-label={dashboardDrawer ? 'Collapse dashboard navigation' : 'Expand dashboard navigation'}
      aria-expanded={dashboardDrawer}
      aria-controls="dashboard-sidebar"
      title={dashboardDrawer ? 'Collapse navigation' : 'Expand navigation'}
    >
      {dashboardDrawer ? <IconChevronLeft size={20} /> : <IconChevronRight size={20} />}
    </Button>
  )
}

export default HeaderDrawer
