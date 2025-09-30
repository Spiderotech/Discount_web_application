import login from "../../../application/useCase/admin/login.js"
import createproduct from "../../../application/useCase/admin/createproduct.js"
import getallproduct from "../../../application/useCase/admin/getallproduct.js"
import getallsellerdata from "../../../application/useCase/admin/getallsellerdata.js"
import getallusers from "../../../application/useCase/admin/getallusers.js"
import getsingleuser from "../../../application/useCase/admin/getsingleuser.js"
import getdeletedusers from "../../../application/useCase/admin/getdeletedusers.js"
import Userverification from "../../../application/useCase/admin/Userverification.js"



const adminController = (adminRepositoryInt,adminRepositoryImp,adminServiceInt,adminServiceImp) => {

    const dbrepository = adminRepositoryInt(adminRepositoryImp())
    const authService = adminServiceInt(adminServiceImp())

    const adminLogin = (req, res) => {
        const { email, password } = req.body
        console.log(email,password);
        login(email, password, dbrepository, authService).then((response) => {
            console.log(response);
            res.json(response)

        }).catch((err) => console.log(err))

    }


    const addproduct = (req, res) => {
        const { title, description,category,discountType,productImage,seller,productUrl} = req.body
      
        createproduct(title, description,category,discountType,productImage,seller,productUrl, dbrepository).then((response) => {
            console.log(response,"ppp");
            res.json(response)

        }).catch((err) => console.log(err))

    }

    const getallsellers=(req,res)=>{
        
        getallsellerdata(dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
    
        }).catch((err)=>console.log(err))
    
     }

     const getallproducts=(req,res)=>{
        
        getallproduct(dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
    
        }).catch((err)=>console.log(err))
    
     }


     const getAllUsers = (req, res) => {
        getallusers(dbrepository).then((response) => {
          console.log(response);
          res.json(response) // Send the list of users as a JSON response
        }).catch((err) => {
          console.log(err);
          res.status(500).json({ error: "An error occurred while fetching users." });
        })
      }


      const getSingleUser = (req, res) => {
        const Id = req.query.id;
        getsingleuser(Id,dbrepository).then((response) => {
          console.log(response);
          res.json(response) // Send the list of users as a JSON response
        }).catch((err) => {
          console.log(err);
          res.status(500).json({ error: "An error occurred while fetching users." });
        })
      }


      const getAlldeletedUsers = (req, res) => {
        getdeletedusers(dbrepository).then((response) => {
          console.log(response);
          res.json(response) // Send the list of users as a JSON response
        }).catch((err) => {
          console.log(err);
          res.status(500).json({ error: "An error occurred while fetching users." });
        })
      }


      const verifyuser=(req,res)=>{
        const Id = req.body.id;
        console.log(Id,"auth");
       
        Userverification(Id,dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
      
        }).catch((err)=>console.log(err))
      
      }

      const sendwarning=(req,res)=>{
        const Id = req.body.id;
        console.log(Id,"auth");
       
        Deleteaccount(Id,dbrepository).then((response)=>{
            console.log(response);
            res.json(response)
      
        }).catch((err)=>console.log(err))
      
      }
      
      

      
    

   


  return{

    adminLogin,
    addproduct,
    getallsellers,
    getallproducts,
    getAllUsers,
    getSingleUser,
    getAlldeletedUsers,
    verifyuser,
    sendwarning
   

  }
}

export default adminController
