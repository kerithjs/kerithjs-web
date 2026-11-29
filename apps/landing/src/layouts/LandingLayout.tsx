import { Outlet } from 'react-router'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'

const LandingLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-void">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default LandingLayout
