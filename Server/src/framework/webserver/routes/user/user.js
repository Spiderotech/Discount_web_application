import userController from "../../../../adapters/controllers/user/userController.js";
import userRepositoryImp from "../../../database/mongodb/repositories/user/userRepositoryImp.js";
import userRepositoryInt from "../../../../application/repositories/user/userRepositoryInt.js";
import userServiceImp from "../../../services/user/userServiceImp.js";
import userServiceInt from "../../../../application/services/user/userServiceInt.js";

const userRouter=(express)=>{
    const router=express.Router()
    const controller=userController(userRepositoryInt,userRepositoryImp,userServiceInt,userServiceImp)
    router.route('/serller-products').get(controller.getallsellersproduct)
    router.route('/auth').post(controller.userauthentication)
    router.route('/getprofile').get(controller.selectprofiledata)
    router.route('/logout').post(controller.removetoken)
    router.route('/delete-account').post(controller.deleteuseraccount)
    router.route('/card-selection').post(controller.virtualcardselection)
    router.route('/update-notification').post(controller.updatenotification)
    router.route('/update-profile').post(controller.updatename)
    router.route('/sellerdata-learning').get(controller.getAlllearningdata)
    router.route('/sellerdata-entertainment').get(controller.getAllentertainmentdata)
    router.route('/sellerdata-fashion').get(controller.getAllfashiondata)
    router.route('/sellerdata-technology').get(controller.getAlltechnologydata)
    router.route('/sellerdata-personalcare').get(controller.getAllpersonalcaredata)
    router.route('/submit-email').post(controller.submitverificationemail)
    router.route('/submit-verification').post(controller.submitverificationId)

   

    return router;

}
export default userRouter ;