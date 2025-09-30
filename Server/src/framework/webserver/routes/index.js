import userRouter from "./user/user.js"
import adminRouter from "./admin/admin.js"
import sellerRouter from "./seller/seller.js"
import commonservice from "./commonservice.js"

const  routes=( app,express)=>{

    app.use('/api/v1/user',userRouter(express))
    app.use('/api/v1/service',commonservice(express))
    app.use('/api/v1/admin',adminRouter(express))
    app.use('/api/v1/seller',sellerRouter(express))

    
    

}
export default routes