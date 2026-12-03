import Button from './ui/Button.js'
import React from 'react'
import { Outlet } from 'react-router'
import DashboardHeader from './ui/DashboardHeader.js'
import HeaderDrawer from './ui/HeaderDrawer.js'
import { useMenu } from '../hooks/hooks.js'

const DashboardLayout = () => {
  const { dashboardDrawer, toggleDashboardDrawer } = useMenu()

  return (
    <div className="min-h-dvh overflow-x-clip bg-bg text-text-primary">
      <DashboardHeader />
      {dashboardDrawer && (
        <Button
          type="button"
          aria-label="Close navigation"
          onClick={toggleDashboardDrawer}
          className="fixed bottom-0 left-0 right-0 top-10 z-20 bg-black/55 sm:hidden"
        />
      )}
      {!dashboardDrawer && (
        <HeaderDrawer className="fixed left-3 top-12 z-40 bg-[#1f1f1f] shadow-lg sm:hidden" />
      )}
      <main
        data-dashboard-main
        className={`min-h-dvh min-w-0 overflow-x-clip px-4 pb-6 pt-16 transition-[margin] duration-200 sm:px-6 sm:py-8 lg:px-8 xl:px-10 ${
          dashboardDrawer ? 'sm:ml-60' : 'sm:ml-15'
        }`}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout
