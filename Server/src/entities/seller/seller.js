

const sellerdata=(name,description,location,username,hashPassword,logo,bannerImage,webUrl,selectedCategories)=>{


    return{
        getname:()=>name,
        getdescription:()=>description,
        getlocation:()=>location,
        getusername:()=>username,
        getpassword:()=>hashPassword,
        getlogo:()=>logo,
        getbanner:()=>bannerImage,
        getweburl:()=>webUrl,
        getcategories:()=>selectedCategories

    }

}
export default sellerdata