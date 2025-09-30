import adminController from "../../../../adapters/controllers/admin/adminController.js";
import adminRepositoryImp from "../../../database/mongodb/repositories/admin/adminRepositoryImp.js";
import adminRepositoryInt from "../../../../application/repositories/admin/adminRepositoryInt.js";
import adminServiceImp from "../../../services/admin/adminServiceImp.js";
import adminServiceInt from "../../../../application/services/admin/adminServiceInt.js";

const adminRouter=(express)=>{
    const router=express.Router()

    const controller=adminController(adminRepositoryInt,adminRepositoryImp,adminServiceInt,adminServiceImp)

    router.route('/login').post(controller.adminLogin)
    router.route('/addproductdata').post(controller.addproduct)
    router.route('/allproductdata').get(controller.getallproducts)
    router.route('/allsellerdata').get(controller.getallsellers)
    router.route('/alluserdata').get(controller.getAllUsers)
    router.route('/userdatabyid').get(controller.getSingleUser)
    router.route('/deleted-userdata').get(controller.getAlldeletedUsers)
    router.route('/user-verification').post(controller.verifyuser)
    router.route('/warning-notification').post(controller.sendwarning)

   
   

    return router;

}
export default adminRouter ;