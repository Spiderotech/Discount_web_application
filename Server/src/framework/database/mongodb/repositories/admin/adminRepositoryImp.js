import admindata from "../../models/admin/AdminModels.js";
import Product from "../../models/admin/ProductModels.js";
import Seller from "../../models/seller/SellerModals.js";
import User from "../../models/user/userModels.js";
import DeletedUser from "../../models/user/userdeleteModels.js";
import cron from 'node-cron';

const adminRepositoryImp = () => {

    const adminExist = async (email, password) => {
        try {
            return await admindata.findOne({ email: email });
        } catch (error) {
            console.error("Error while finding the admin:", error);
            throw new Error("An error occurred while finding the admin.");
        }
    };

    const generatePromoCode = () => {
        return Math.random().toString(36).substring(2, 10).toUpperCase();
    };

    const createproduct = (user) => {
        const promocode = generatePromoCode();
        const promoCodeExpiration = new Date();
        promoCodeExpiration.setHours(promoCodeExpiration.getHours() + 24); // Expiration after 24 hours

        const newproduct = new Product({
            name: user?.getname(),
            description: user?.getdescription(),
            online: user?.gettype(),
            category: user?.getcategory(),
            image: user?.getproductimage(),
            sellerId: user?.getseller(),
            promocode: promocode,
            promoCodeExpiration: promoCodeExpiration,
            redirectionUrl: user?.getproducturl(),
        });

        return newproduct.save();
    };

    // Task to update promo codes every 24 hours
    cron.schedule('0 0 * * *', async () => {
        try {
            const products = await Product.find({ promoCodeExpiration: { $lte: new Date() } });

            products.forEach(async (product) => {
                product.promocode = generatePromoCode();
                product.promoCodeExpiration = new Date();
                product.promoCodeExpiration.setHours(product.promoCodeExpiration.getHours() + 24);
                await product.save();
            });

            console.log('Promo codes updated for products');
        } catch (error) {
            console.error('Error updating promo codes:', error);
        }
    });

    const getsellers = async () => {
        try {
            // Fetch all sellers
            const sellers = await Seller.find();
    
            // Iterate over each seller to get their products
            const sellersWithProducts = await Promise.all(sellers.map(async (seller) => {
                const products = await Product.find({ sellerId: seller._id }); // Find all products associated with the seller
    
                return {
                    seller,
                    products,
                };
            }));
    
            return sellersWithProducts;
        } catch (error) {
            console.error("Error fetching sellers with their products:", error);
            throw new Error("An error occurred while retrieving sellers with their products.");
        }
    };

    const getproducts=async ()=>{
        try {
            // Find all products and populate the 'sellerId' field with data from the Seller schema
            const products = await Product.find().populate({
                path: 'sellerId',
                select: 'name description location email logo webUrl bannerImage category ', // Select fields to retrieve from the Seller schema
            });
    
            return products;
        } catch (error) {
            console.error("Error fetching products with seller data:", error);
            throw new Error("An error occurred while retrieving products with seller data.");
        }

    }

    const getusers = async () => {
        return await User.find(); // Assuming you have a User model set up
      };

      const getsingleusers = async (userId) => {
        try {
          return await User.findById(userId); // Find the user by ID
        } catch (error) {
          throw new Error("Error finding user by ID.");
        }
      };

      const getdeleteduser = async () => {
        return await DeletedUser.find(); // Assuming you have a User model set up
      };

      const verifyUseraccount = async (userId) => {
        try {
            const user = await User.findById(userId);
            if (!user) {
                throw new Error("User not found");
            }
            user.verified = true;
            return await user.save(); // Save updated verification status
        } catch (error) {
            console.error("Error verifying user:", error);
            throw new Error("An error occurred while verifying the user.");
        }
    };


    return {
        adminExist,
        createproduct,
        getsellers,
        getproducts,
        getusers,
        getsingleusers,
        getdeleteduser,
        verifyUseraccount
    };
};

export default adminRepositoryImp;
