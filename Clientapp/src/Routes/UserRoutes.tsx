import { Routes, Route, } from 'react-router-dom';
import {Accountpage,Loginpage,Verificationpage,Singlesellerproductpage,Allsellerspage,Entertainmentsellerspage,Fashionsellerspage,Learningsellerspage,Personalcaresellerpage,Technologysellerspage} from "../Modules/User/Pages/index"

const UserRoutes = () => {
  return (

    <Routes>
            <Route path='accounts' element={< Accountpage/>}/>
            <Route path='auth-login' element={< Loginpage/>}/>
            <Route path='auth-verification' element={< Verificationpage/>}/>
            <Route path='/seller-products/:sellerId' element={< Singlesellerproductpage/>}/>
            <Route path='seller-all' element={< Allsellerspage/>}/>
            <Route path='seller-entertainment' element={< Entertainmentsellerspage/>}/>
            <Route path='seller-fashion' element={< Fashionsellerspage/>}/>
            <Route path='seller-learning' element={< Learningsellerspage/>}/>
            <Route path='seller-personalcare' element={< Personalcaresellerpage/>}/>
            <Route path='seller-technology' element={< Technologysellerspage/>}/>
        </Routes>
   
  )
}

export default UserRoutes
