
import sellerController from "../../../../adapters/controllers/seller/sellerController.js";
import sellerRepositoryImp from "../../../database/mongodb/repositories/seller/sellerRepositoryImp.js";
import sellerRepositoryInt from "../../../../application/repositories/seller/sellerRepositoryInt.js";
import sellerServiceImp from "../../../services/seller/sellerServiceImp.js";
import sellerServiceInt from "../../../../application/services/seller/sellerServiceInt.js";

const sellerRouter=(express)=>{
    const router=express.Router()

    const controller=sellerController(sellerRepositoryInt,sellerRepositoryImp,sellerServiceInt,sellerServiceImp)
    router.route('/createseller').post(controller.createseller)
    router.route('/getallseller').get(controller.getallsellers)
    router.route('/login').post(controller.sellerLogin)
    router.route('/getsellerprofile').get(controller.sellerProfile)
    router.route('/getsellerproduct').get(controller.sellerProduct)


    

   

    return router;

}
export default sellerRouter ;