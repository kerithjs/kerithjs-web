import { Outlet } from 'react-router'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'

const LandingLayout = () => {
  return (
    <div className="flex min-h-svh flex-col bg-void">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-8 focus:left-8 focus:z-[100] focus:bg-orange focus:px-16 focus:py-8 focus:text-body-sm focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default LandingLayout
