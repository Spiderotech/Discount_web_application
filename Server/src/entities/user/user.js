

const userdata=(email,image,name,fcmtoken)=>{


    return{
        getname:()=>name,
        getemail:()=>email,
        getimage:()=>image,
        gettoken:()=>fcmtoken,
       

    }

}
export default userdata