import userdata from "../../../entities/user/user.js";

const authentication = async (email, image, name, fcmtoken, repositories, authService) => {
  try {
    // Check if the user already exists by email
    const isEmail = await repositories.userExist(email);

    if (!isEmail) {
      // Create user data using the provided details
      const userDetails = userdata(email, image, name, fcmtoken);

      // Create a new user in the repository
      const newUser = await repositories.create(userDetails);

      console.log(newUser);
      

      // Structure the new user's essential data for token generation
      const userPayload = {
        userId: newUser._id,
        userName: newUser.name,
        userEmail: newUser.email,
        userImage:newUser.image,
        userVerified:newUser.verified,
      };

      // Generate an access token for the user
      const accessToken = await authService.generateAccessToken(userPayload);

      // Return the access token and user data
      return { accessToken, user: userPayload };
    } else {
      // Handle logic for existing user (e.g., login process)
      // Could include generating access tokens for existing users, etc.
      const existingUser = await repositories.userExist(email);

      const userPayload = {
        userId: existingUser._id,
        userName: existingUser.name,
        userEmail: existingUser.email,
        userImage:existingUser.image,
        userVerified:existingUser.verified,
      };


      const accessToken = await authService.generateAccessToken(userPayload);

      // Return the access token and user data for existing user
      return { accessToken, user: userPayload };
    }
  } catch (error) {
    console.error("Error in authentication process:", error);
    throw new Error("Authentication failed");
  }
};

export default authentication;
