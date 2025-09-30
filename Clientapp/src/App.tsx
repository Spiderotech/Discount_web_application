import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { Loginpage } from './Modules/Admin/Pages';
import LoadingPage from './Modules/Admin/Components/Loadingpage';
import Homepage from './Modules/User/Pages/Homepage';
import Notification from './Modules/User/Components/Nottification';
import Loginpages from './Modules/Seller/Pages/Loginpages';




const AdminRoutes = lazy(() => import('./Routes/AdminRoutes'))
const UserRoutes = lazy(() => import('./Routes/UserRoutes'))
const SellerRoutes = lazy(() => import('./Routes/SellerRoutes'))

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Suspense fallback={<LoadingPage />}><Homepage /></Suspense>} />
        <Route path='/*' element={<Suspense fallback={<LoadingPage />}><UserRoutes /></Suspense>} />
        <Route path='/admin' element={<Suspense fallback={<LoadingPage />}><Loginpage /></Suspense>} />
        <Route path='/admin/*' element={<Suspense fallback={<LoadingPage />}><AdminRoutes /></Suspense>} />
        <Route path='/sellers' element={<Suspense fallback={<LoadingPage />}><Loginpages /></Suspense>} />
        <Route path='/sellers/*' element={<Suspense fallback={<LoadingPage />}><SellerRoutes /></Suspense>} />
      </Routes>
      <Notification/>
    </BrowserRouter>



  )
}

export default App
