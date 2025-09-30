import { Routes, Route, } from 'react-router-dom';
import {Homepage,Accountpage,Promocodepage,Redirectionpage} from "../Modules/Seller/Pages/index"



const SellerRoutes = () => {
    return (
        <Routes>
             <Route path='dashboard' element={< Homepage/>}/>
             <Route path='account' element={< Accountpage/>}/>
             <Route path='product-promocode' element={< Promocodepage/>}/>
             <Route path='product-redirection' element={< Redirectionpage/>}/>
          
           
        </Routes>
    )
}

export default SellerRoutes