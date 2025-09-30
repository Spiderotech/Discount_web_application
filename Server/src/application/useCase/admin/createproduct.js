import productdata from "../../../entities/admin/product.js";

const createproduct = async (title, description,category,discountType,productImage,seller,productUrl,repositories) => {
   

    try {
        const data= productdata(title, description,category,discountType,productImage,seller,productUrl)
        console.log(data,"hello");

        const product = await repositories.createproduct(data)
        console.log(product,"hhh");
    
        return { status: true,product }

    } catch {
        return { message: 'Error creating user prduct', status: false };

    }






}
export default createproduct