import { BrowserRouter, Route, Routes } from 'react-router'
import LandingLayout from '@/layouts/LandingLayout'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
