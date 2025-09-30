

const productdata=(title, description,category,discountType,productImage,seller,productUrl)=>{


    return{
        getname:()=>title,
        getdescription:()=>description,
        getcategory:()=>category,
        gettype:()=>discountType,
        getproductimage:()=>productImage,
        getseller:()=>seller,
        getproducturl:()=>productUrl,
       

    }

}
export default productdata