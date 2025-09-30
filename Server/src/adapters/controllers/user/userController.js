import getallsellersproducts from "../../../application/useCase/user/getallsellersproducts.js"
import authentication from "../../../application/useCase/user/authentication.js"
import Getprofile from "../../../application/useCase/user/Getprofile.js"
import Removetoken from "../../../application/useCase/user/Removetoken.js"
import Deleteaccount from "../../../application/useCase/user/Deleteaccount.js"
import Updatename from "../../../application/useCase/user/Updatename.js"
import Updatenotification from "../../../application/useCase/user/Updatenotification.js"
import getallentertainmentdata from "../../../application/useCase/user/getallentertainmentdata.js"
import getallfashiondata from "../../../application/useCase/user/getallfashiondata.js"
import getalllearningdata from "../../../application/useCase/user/getalllearningdata.js"
import getallpersonalcaredata from "../../../application/useCase/user/getallpersonalcaredata.js"
import getalltechnologydata from "../../../application/useCase/user/getalltechnologydata.js"
import Cardselection from "../../../application/useCase/user/Cardselection.js"
import Submitemail from "../../../application/useCase/user/Submitemail.js"
import SubmitId from "../../../application/useCase/user/SubmitId.js"

const userController = (userRepositoryInt,userRepositoryImp,userServiceInt,userServiceImp) => {

  const dbrepository = userRepositoryInt(userRepositoryImp())
  const authService = userServiceInt(userServiceImp())

  const getallsellersproduct=(req,res)=>{
    const sellerId=req.query.id
    console.log(sellerId,"ddd");
        
    getallsellersproducts(dbrepository,sellerId).then((response)=>{
        console.log(response);
        res.json(response)

    }).catch((err)=>console.log(err))

 }

 const userauthentication = (req, res) => {
  const { email,image,name,fcmtoken } = req.body
  console.log(email,image,name,fcmtoken);
  
  authentication(email,image,name,fcmtoken, dbrepository, authService).then((response) => {
      console.log(response, "login");
      res.json(response)

  }).catch((err) => console.log(err))

}

const selectprofiledata=(req,res)=>{
  const Id = req.query.id;
  console.log(Id,"auth");
 
  Getprofile(Id,dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}

const removetoken=(req,res)=>{
  const Id = req.body.id;
  console.log(Id,"auth");
 
  Removetoken(Id,dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}

const deleteuseraccount=(req,res)=>{
  const Id = req.body.id;
  console.log(Id,"auth");
 
  Deleteaccount(Id,dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}

const virtualcardselection=(req,res)=>{
  const Id = req.body.userId;
  console.log(Id,"auth");
 
  Cardselection(Id,dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}

const updatename = (req, res) => {
  const { id, name } = req.body;
  console.log(id, name, "update name");

  Updatename(id, name, dbrepository).then((response) => {
    console.log(response, "name updated");
    res.json(response);
  }).catch((err) => console.log(err))
}

// New function to update the user's notification settings
const updatenotification = (req, res) => {
  const { id, pushNotification, emailNotification } = req.body;

  const notificationSettings = {
    pushNotification,
    emailNotification
  };
  console.log(notificationSettings);
  

  Updatenotification(id, notificationSettings)
    .then((response) => {
      console.log(response, "notification settings updated");
      res.json(response);
    })
    .catch((err) => console.log(err));
};


const getAlllearningdata=(req,res)=>{
        
  getalllearningdata(dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}


const getAllentertainmentdata=(req,res)=>{
        
  getallentertainmentdata(dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}



const getAllfashiondata=(req,res)=>{
        
  getallfashiondata(dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}



const getAlltechnologydata=(req,res)=>{
        
  getalltechnologydata(dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}



const getAllpersonalcaredata=(req,res)=>{
        
  getallpersonalcaredata(dbrepository).then((response)=>{
      console.log(response);
      res.json(response)

  }).catch((err)=>console.log(err))

}


const submitverificationemail = (req, res) => {
  const { id, companyName,email } = req.body;
  console.log(id, companyName,email, "update name");

  Submitemail(id, companyName,email, dbrepository).then((response) => {
    console.log(response, "name updated");
    res.json(response);
  }).catch((err) => console.log(err))
}

const submitverificationId = (req, res) => {
  const { id, companyName,frontCardUrl,backCardUrl} = req.body;
  console.log(id, companyName, "update name");

  SubmitId(id, companyName,frontCardUrl,backCardUrl, dbrepository).then((response) => {
    console.log(response, "name updated");
    res.json(response);
  }).catch((err) => console.log(err))
}




    
  return {
    getallsellersproduct,
    userauthentication,
    selectprofiledata,
    removetoken,
    deleteuseraccount,
    virtualcardselection,
    updatename,
    updatenotification,
    getAllpersonalcaredata,
    getAlltechnologydata,
    getAllfashiondata,
    getAllentertainmentdata,
    getAlllearningdata,
    submitverificationemail,
    submitverificationId
    

  }
}

export default userController
