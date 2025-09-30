import Seller from "../../models/seller/SellerModals.js";
import Product from "../../models/admin/ProductModels.js";

const sellerRepositoryImp = () => {

    const sellerExist = async (username) => {
        console.log(username, "email");
       
        try {
          return await  Seller.findOne({email:username});
    
         
        } catch (error) {
          console.error("Error while finding the admin:", error);
          throw new Error("An error occurred while finding the admin.");
        }
      };

      const createseller = (user) => {
        console.log(user, "dbbbbb");
        const newseller = new Seller({
            name:user?.getname(),
            description:user?.getdescription(),
            location:user?.getlocation(),
            email:user?.getusername(),
            password:user?.getpassword(),
            logo:user?.getlogo(),
            bannerImage:user?.getbanner(),
            webUrl:user?.getweburl(),
            category:user?.getcategories(),
       
        })
        return newseller.save()
    
      }

      const getsellers = async () => {
        try {
            const sellers = await Seller.find(); 
            return sellers;
        } catch (error) {
            console.error("Error while fetching sellers:", error);
            throw new Error("An error occurred while fetching sellers.");
        }
    };

    const adminExist = async (email, password) => {
      try {
          return await Seller.findOne({ email: email });
      } catch (error) {
          console.error("Error while finding the admin:", error);
          throw new Error("An error occurred while finding the admin.");
      }
  };

  const sellerProducts = async (Id) => {
    try {
        const products = await Product.find({ sellerId: Id });
        return products;
    } catch (error) {
        console.error("Error while fetching seller products:", error);
        throw new Error("An error occurred while fetching seller products.");
    }
};

// Fetch seller profile details by seller ID
const sellerProfile = async (Id) => {
    try {
        const seller = await Seller.findById(Id);
        if (!seller) {
            throw new Error("Seller not found.");
        }
        return seller;
    } catch (error) {
        console.error("Error while fetching seller profile:", error);
        throw new Error("An error occurred while fetching seller profile.");
    }
};
      


  return {
    sellerExist,
    createseller,
    getsellers,
    adminExist,
    sellerProducts,
    sellerProfile

  }
}

export default sellerRepositoryImp
