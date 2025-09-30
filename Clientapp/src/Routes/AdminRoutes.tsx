import { Routes, Route, } from 'react-router-dom';
import {Homepage,Cardpage,Sellercreation,Deleteduser,Productcreation,Productdetails,Promocodepage,Redirectiondetails,Sellerdetails,Userdetailpage,Userlistpage} from "../Modules/Admin/Pages/index"



const AdminRoutes = () => {
    return (
        <Routes>
            <Route path='dashboard' element={< Homepage/>}/>
            <Route path='users' element={<Userlistpage/>}/>
            <Route path='cards' element={<Cardpage/>}/>
            <Route path='seller-creation' element={< Sellercreation/>}/>
            <Route path='deleted-user' element={< Deleteduser/>}/>
            <Route path='product-creation' element={< Productcreation/>}/>
            <Route path='products' element={< Productdetails/>}/>
            <Route path='promocode' element={< Promocodepage/>}/>
            <Route path='redirection' element={< Redirectiondetails/>}/>
            <Route path='seller' element={< Sellerdetails/>}/>
            <Route path='users-details/:id' element={< Userdetailpage/>}/>
        </Routes>
    )
}

export default AdminRoutes