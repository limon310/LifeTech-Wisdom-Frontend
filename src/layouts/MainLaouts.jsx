import { Outlet } from 'react-router'
import Navbar from '../components/shared/Navbar/Navbar'
import Footer from '../components/shared/Footer/Footer'
const MainLayout = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar />
      <div className='flex-1 pt-24'>
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default MainLayout
