import createsellerdata from "../../../application/useCase/seller/createsellerdata.js"
import getallsellerdata from "../../../application/useCase/seller/getallsellerdata.js"
import login from "../../../application/useCase/seller/login.js"
import Getsellerproduct from "../../../application/useCase/seller/Getsellerproduct.js"
import Getprofile from "../../../application/useCase/seller/Getprofile.js"

const sellerController = (sellerRepositoryInt,sellerRepositoryImp,sellerServiceInt,sellerServiceImp) => {

    const dbrepository = sellerRepositoryInt(sellerRepositoryImp())
    const authService = sellerServiceInt(sellerServiceImp())

    const createseller = (req, res) => {
        console.log(req.body);

        const{name,description,location,username,password,logo,bannerImage,webUrl,selectedCategories}=req.body

            createsellerdata(name,description,location,username,password,logo,bannerImage,webUrl,selectedCategories,dbrepository,authService).then((response) => {

            res.json(response)

        }).catch((err) => console.log(err))

    }

    const getallsellers=(req,res)=>{
        
        getallsellerdata(dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
    
        }).catch((err)=>console.log(err))
    
     }


     const sellerLogin = (req, res) => {
        const { email, password } = req.body
        console.log(email,password);
        login(email, password, dbrepository, authService).then((response) => {
            console.log(response);
            res.json(response)

        }).catch((err) => console.log(err))

    }   


    const sellerProfile=(req,res)=>{
        const Id = req.query.id;
        console.log(Id,"auth");
       
        Getprofile(Id,dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
      
        }).catch((err)=>console.log(err))
      
      }

      const sellerProduct=(req,res)=>{
        const Id = req.query.id;
        console.log(Id,"auth");
       
        Getsellerproduct(Id,dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
      
        }).catch((err)=>console.log(err))
      
      }


  return {
    createseller,
    getallsellers,
    sellerLogin,
    sellerProfile,
    sellerProduct

  }
}

export default sellerController
