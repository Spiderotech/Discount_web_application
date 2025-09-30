import React from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import AppleSignin from 'react-apple-signin-auth';
import VerificationHeader from '../Components/Verificationheader';
import VerificationFooter from '../Components/Verificationfooter';
import { jwtDecode } from "jwt-decode";
import userAxios from '../Utils/axios';
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../../Redux/reducer/UserSlice";

const LoginPage = () => {
    let currentToken = localStorage.getItem('fcmToken');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    console.log(currentToken,"token");
    const handleGoogleLoginSuccess = async (response) => {
        try {
            const { credential } = response;
            const userData = jwtDecode(credential);

            console.log('User data:', userData);

            const data = { email: userData.email,image:userData.picture,name:userData.name,fcmtoken:currentToken };
            console.log(data);
            

            try {
                const response = await userAxios.post('/auth', data);
                console.log(response.data);
                localStorage.setItem('access_token_user', response.data.accessToken);
                dispatch(login({
                    id: response.data.user.userId,
                    name: response.data.user.userName,
                    email: response.data.user.userEmail,
                    verified:response.data.user.userVerified,
                    image:response.data.user.userImage,
                    access_token: response.data.accessToken,

                }));
                navigate('/auth-verification');
            } catch (error) {
                console.error('Login failed:', error);
                // Handle login failure, e.g., show error message
            } 

            // Handle successful Google login
        } catch (error) {
            console.error('Google login failed:', error);
        }
    };

  const handleGoogleLoginFailure = (error) => {
    console.log('Google Login Failed:', error);
  };

  const handleAppleLoginSuccess = (response) => {
    console.log('Apple Login Success:', response);
  };

  const handleAppleLoginFailure = (error) => {
    console.log('Apple Login Failed:', error);
  };

  return (
    <GoogleOAuthProvider clientId="125895211787-eq3ivugc3jn1qetk7qp8rt0smu21p4am.apps.googleusercontent.com">
        <VerificationHeader />
      <div className="min-h-screen flex flex-col bg-gray-100">
        {/* Header */}
        

        {/* Main content */}
        <div className="flex-grow flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
            <h1 className="text-2xl font-bold mb-4">Log in or create your Account</h1>
            <p className="text-gray-600 mb-4">Enter your personal email address to continue.</p>

            <div className="mt-4 flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleLoginSuccess}
                onError={handleGoogleLoginFailure}
                useOneTap={true} // Optional for one-tap login
                render={(renderProps) => (
                  <button
                    onClick={renderProps.onClick}
                    disabled={renderProps.disabled}
                    className="bg-red-600 text-white py-3 w-full rounded-lg"
                  >
                    Sign in with Google
                  </button>
                )}
              />
            </div>

            {/* Apple Login Button */}
            <div className="mt-4">
              <AppleSignin
                authOptions={{
                  clientId: 'com.your.client.id', // Replace with your Apple client ID
                  scope: 'email name',
                  redirectURI: 'https://your-redirect-uri.com', // Your redirect URL
                  usePopup: true, // For an Apple popup login
                }}
                render={({ signIn }) => (
                  <button
                    onClick={signIn}
                    className="bg-black text-white py-3 w-full rounded-lg"
                  >
                    Sign in with Apple
                  </button>
                )}
                onSuccess={handleAppleLoginSuccess}
                onError={handleAppleLoginFailure}
                usePopup={true}
              />
            </div>

            {/* Terms and Conditions */}
            <p className="text-sm text-gray-500 mb-4 mt-10">
              By selecting <strong>Agree and continue</strong>, I accept the Spidero{' '}
              <a href="#" className="text-blue-600">Terms of Service</a> and have read and understood the{' '}
              <a href="#" className="text-blue-600">Privacy Policy</a> and{' '}
              <a href="#" className="text-blue-600">Cookie Policy</a>. I confirm that I’m 13 years of age or older 
              (and obtained parental consent), or 18 years of age or older.
            </p>
          </div>
        </div>

        {/* Footer */}
        <VerificationFooter />
      </div>
    </GoogleOAuthProvider>
  );
};

export default LoginPage;
