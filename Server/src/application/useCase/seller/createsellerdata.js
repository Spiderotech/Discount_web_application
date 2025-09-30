import sellerdata from "../../../entities/seller/seller.js";

const createsellerdata = async (name, description, location, username, password, logo, bannerImage, webUrl, selectedCategories, repositories, authService) => {
  try {
    // Check if the username already exists
    const existingSeller = await repositories.sellerExist(username);
    if (existingSeller) {
      return { status: false, message: "Username already exists" };
    }

    // Hash the password
    const hashPassword = await authService.bcryptpassword(password);

    // Create seller data
    const sellerDetails = sellerdata(name, description, location, username, hashPassword, logo, bannerImage, webUrl, selectedCategories);

    // Save the new seller to the database
    const newseller = await repositories.createseller(sellerDetails);


    return { status: true, newseller };
  } catch (error) {
    console.error("Error creating new seller:", error.message);
    return { status: false, message: error.message };
  }
};

export default createsellerdata;
