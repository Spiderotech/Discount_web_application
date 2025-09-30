import Product from "../../models/admin/ProductModels.js";
import Seller from "../../models/seller/SellerModals.js";
import User from "../../models/user/userModels.js";
import DeletedUser from "../../models/user/userdeleteModels.js";

const userRepositoryImp = () => {

  const getsellersproducts = async (sellerId) => {
    try {
      // Find the seller by ID
      const seller = await Seller.findById(sellerId);
      if (!seller) {
        return { error: "Seller not found" };
      }

      // Find products associated with the seller using sellerId
      const products = await Product.find({ sellerId: seller._id });

      return { seller, products }; // Return both seller and products
    } catch (error) {
      console.error("Error fetching seller or products:", error);
      return { error: "An error occurred while fetching seller data" };
    }
  };
  const userExist = async (email) => {
    try {
        return await User.findOne({ email: email });
    } catch (error) {
        console.error("Error while finding the admin:", error);
        throw new Error("An error occurred while finding the admin.");
    }
};

const create = (userDetails) => {
       
  const newuser = new User({
    name:userDetails?.getname(),
    email:userDetails?.getemail(),
    image:userDetails?.getimage(),
    fcmtoken:userDetails?.gettoken(),
  
  })
  return newuser.save()

}

const userProfile = async (userId) => {
       
  return await User.findById(userId)
}

const removeFCMToken = async (Id) => {
  try {
    // Find the user by ID
    console.log(Id);
    
    const user = await User.findById(Id);
    console.log(user);
    
    
    // Check if user exists and has an FCM token
    if (user && user.fcmtoken) {
      // Remove the FCM token by setting it to null
      await User.findByIdAndUpdate(Id, { $unset: { fcmtoken: "" } });
      console.log("FCM token removed successfully.");
    } else {
      console.log("No FCM token found for the user.");
    }
  } catch (error) {
    console.error("Error removing FCM token:", error);
    throw error;
  }
};

const removeUseraccount = async (Id) => {
  try {
    // Find the user by ID
    const user = await User.findById(Id);

    if (!user) {
      throw new Error("User not found");
    }

    // Create a new entry in the DeletedUser collection
    const deletedUser = new DeletedUser({
      name: user.name,
      email: user.email,
      image: user.image,
      verified: user.verified,
      cardOption: user.cardOption,
      fcmtoken: user.fcmtoken,
      companyName: user.companyName,
      companyEmail: user.companyEmail,
      companyDocuments: user.companyDocuments,
      deletedAt: new Date(), // current date/time of deletion
      
    });

    // Save the deleted user data
    await deletedUser.save();

    // Now delete the user from the User collection
    await User.findByIdAndDelete(Id);

    console.log(`User with ID ${Id} has been deleted and moved to DeletedUser collection`);
    
  } catch (error) {
    console.error("Error removing user account:", error);
    throw error;
  }
};


const updateCardoption = async (Id) => {

  try {
    // Find the user by ID
    const user = await User.findById(Id);

    if (!user) {
      throw new Error("User not found");
    }

    // If the cardOption is false, update to true; otherwise, leave it unchanged
    const newCardOption = !user.cardOption; // This will toggle the current value (true -> false, false -> true)

    // Update the cardOption field
    const updatedUser = await User.findByIdAndUpdate(
      Id,
      { cardOption: newCardOption },
      { new: true } // Return the updated document
    );

    console.log(`User with ID ${Id} has updated cardOption to ${newCardOption}`);
    return updatedUser; // Return the updated user data
    
  } catch (error) {
    console.error("Error updating cardOption:", error);
    throw error;
  }
  
};

const updateName = async (Id, newName) => {
  try {
    // Find the user by ID
    const user = await User.findById(Id);

    if (!user) {
      throw new Error("User not found");
    }

    // Update the user's name
    user.name = newName;

    // Save the updated user back to the database
    const updatedUser = await user.save();

    console.log(`User with ID ${Id} has updated their name to ${newName}`);
    return updatedUser; // Return the updated user data
    
  } catch (error) {
    console.error("Error updating user's name:", error);
    throw error;
  }
};

const updateNotifications = async (Id, notifications) => {
  try {
    const user = await User.findById(Id);
    console.log(user);
    

    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = await User.findByIdAndUpdate(
      Id,
      {
        pushNotification: notifications.pushNotification ?? user.pushNotification,
        emailNotification: notifications.emailNotification ?? user.emailNotification,
      },
      { new: true } // Return the updated document
    );

    console.log(`User with ID ${Id} has updated notification settings.`);
    return updatedUser;
    
  } catch (error) {
    console.error("Error updating notification settings:", error);
    throw error;
  }
};

const getallentertainmentdatas = async () => {
  try {
      // Fetch all sellers that have "Learning" in their category array
      const sellers = await Seller.find({ category: "Entertainment" });

      // Iterate over each seller to get their products
      const sellersWithProducts = await Promise.all(sellers.map(async (seller) => {
          // Find all products associated with the seller
          const products = await Product.find({ sellerId: seller._id });

          return {
              seller,
              products,
          };
      }));

      return sellersWithProducts;
  } catch (error) {
      console.error("Error fetching sellers with their Learning products:", error);
      throw new Error("An error occurred while retrieving sellers with their Learning products.");
  }
};


const getallfashiondatas = async () => {
  try {
      // Fetch all sellers that have "Learning" in their category array
      const sellers = await Seller.find({ category: "Fashion" });

      // Iterate over each seller to get their products
      const sellersWithProducts = await Promise.all(sellers.map(async (seller) => {
          // Find all products associated with the seller
          const products = await Product.find({ sellerId: seller._id });

          return {
              seller,
              products,
          };
      }));

      return sellersWithProducts;
  } catch (error) {
      console.error("Error fetching sellers with their Learning products:", error);
      throw new Error("An error occurred while retrieving sellers with their Learning products.");
  }
};



const getalltechnologydatas = async () => {
  try {
      // Fetch all sellers that have "Learning" in their category array
      const sellers = await Seller.find({ category: "Technology" });

      // Iterate over each seller to get their products
      const sellersWithProducts = await Promise.all(sellers.map(async (seller) => {
          // Find all products associated with the seller
          const products = await Product.find({ sellerId: seller._id });

          return {
              seller,
              products,
          };
      }));

      return sellersWithProducts;
  } catch (error) {
      console.error("Error fetching sellers with their Learning products:", error);
      throw new Error("An error occurred while retrieving sellers with their Learning products.");
  }
};



const getallpersonalcaredatas = async () => {
  try {
      // Fetch all sellers that have "Learning" in their category array
      const sellers = await Seller.find({ category: "Personal Care" });

      // Iterate over each seller to get their products
      const sellersWithProducts = await Promise.all(sellers.map(async (seller) => {
          // Find all products associated with the seller
          const products = await Product.find({ sellerId: seller._id });

          return {
              seller,
              products,
          };
      }));

      return sellersWithProducts;
  } catch (error) {
      console.error("Error fetching sellers with their Learning products:", error);
      throw new Error("An error occurred while retrieving sellers with their Learning products.");
  }
};



const getalllearningdatas = async () => {
  try {
      // Fetch all sellers that have "Learning" in their category array
      const sellers = await Seller.find({ category: "Learning" });

      // Iterate over each seller to get their products
      const sellersWithProducts = await Promise.all(sellers.map(async (seller) => {
          // Find all products associated with the seller
          const products = await Product.find({ sellerId: seller._id });

          return {
              seller,
              products,
          };
      }));

      return sellersWithProducts;
  } catch (error) {
      console.error("Error fetching sellers with their Learning products:", error);
      throw new Error("An error occurred while retrieving sellers with their Learning products.");
  }
};



const updateCompanyemail = async (id, newCompanyEmail,email) => {
  try {
    // Find the user by ID
    const user = await User.findById(id);

    if (!user) {
      throw new Error("User not found");
    }

    // Update the company's email
    user.companyName=newCompanyEmail;
    user.companyEmail = email;
    user.verified = 'processing';

    // Save the updated user back to the database
    const updatedUser = await user.save();

    console.log(`User with ID ${id} has updated their company email to ${newCompanyEmail}`);
    return updatedUser; // Return the updated user data
  } catch (error) {
    console.error("Error updating company email:", error);
    throw error;
  }
};


const updateCompanyId = async (id, companyName, frontCardUrl, backCardUrl) => {
  try {
    // Find the user by ID
    const user = await User.findById(id);

    if (!user) {
      throw new Error("User not found");
    }

    // Update company name and company documents
    user.companyName = companyName;
    user.companyDocuments = [frontCardUrl, backCardUrl];
    user.verified = 'processing';

    // Save the updated user back to the database
    const updatedUser = await user.save();

    console.log(`User with ID ${id} has updated their company name to ${companyName} and company documents.`);
    return updatedUser; // Return the updated user data
  } catch (error) {
    console.error("Error updating company details:", error);
    throw error;
  }
};



    
  return {
    getsellersproducts,
    userExist,
    create,
    userProfile,
    removeFCMToken,
    removeUseraccount,
    updateCardoption,
    updateName,
    updateNotifications,
    getallentertainmentdatas,
    getallfashiondatas,
    getalltechnologydatas,
    getallpersonalcaredatas,
    getalllearningdatas,
    updateCompanyemail,
    updateCompanyId

  }
}

export default userRepositoryImp
