import React, { useState, useEffect } from 'react';
import VerificationHeader from '../Components/Verificationheader';
import VerificationFooter from '../Components/Verificationfooter';
import userAxios from '../Utils/axios';
import Axios from "../../Admin/Utils/Service/axios"
import { useNavigate } from 'react-router-dom';
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

import { useLoadScript } from '@react-google-maps/api';

const libraries = ['places']; // Load the places library for autocomplete

type RootState = {
  user: {
      value: {
          id: string | null;
          name: string | null;
          email: string | null;
          image: string | null;
          verified: string | null;
          access_token: string;

      };
  };
};

const VerificationPage = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: '', // Replace with your API key
    libraries,
  });

  const [step, setStep] = useState(1);
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(''); // To store email validation errors
  const [useAlternativeMethod, setUseAlternativeMethod] = useState(false);
  const [frontCard, setFrontCard] = useState(null);
  const [backCard, setBackCard] = useState(null);
  const [autocomplete, setAutocomplete] = useState(null);
  const [frontCardPreview, setFrontCardPreview] = useState(null);
  const [backCardPreview, setBackCardPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userdata = useSelector((state: RootState) => state.user.value);
  const id=userdata.id

  useEffect(() => {
    if (isLoaded && !autocomplete) {
      const input = document.getElementById('autocomplete-input');
      const options = {
        types: ['establishment'], // Restrict to company names or establishments
      };
      const autocompleteInstance = new window.google.maps.places.Autocomplete(input, options);
      autocompleteInstance.addListener('place_changed', () => {
        const place = autocompleteInstance.getPlace();
        setCompanyName(place.name); // Set the company name from Google Places
      });
      setAutocomplete(autocompleteInstance);
    }
  }, [isLoaded, autocomplete]);

  // Validate email when trying to send email
  const validateEmail = () => {
    const domain = companyName.toLowerCase().replace(/\s+/g, ''); // Remove spaces from company name
    const emailDomain = email.split('@')[1]; // Get domain part of the email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email format validation

    if (!emailRegex.test(email)) {
      setEmailError('Invalid email format.');
      return false;
    } else if (!emailDomain || !emailDomain.includes(domain)) {
      setEmailError(`The email should be a valid company email (e.g., user@${domain}.com).`);
      return false;
    } else {
      setEmailError(''); // Clear errors if validation passes
      return true;
    }
  };

  // Handle email submission with validation
  const handleSendEmail = async () => {
    setIsSubmitting(true);
    if (validateEmail()) {
      const body = {
        id,
        companyName,
        email,
      };
      try {
        const response = await userAxios.post('/submit-email',body);
        alert('Verification email sent successfully!');
        console.log('Email verification response:', response.data);
        setTimeout(() => {
          navigate('/'); // Replace '/home' with your home route
        }, 5000);
      } catch (error) {
        console.error('Email verification failed:', error);
      }
    }
  };

  const handleNextStep = () => {
    if (companyName) {
      setStep(2);
    }
  };

  const handleAlternativeMethod = () => {
    setUseAlternativeMethod(true);
    setStep(3);
  };

  const handleFileUpload = (e, setFile, setPreview) => {
    const file = e.target.files[0];
    setFile(file);
    setPreview(URL.createObjectURL(file)); // Set preview URL for image
  };

  const handleFileSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (!frontCard || !backCard) {
        alert('Both front and back ID images are required.');
        return;
      }

      // Upload Front Card to S3
      const frontCardResponse = await Axios.get('/s3service'); // S3 presigned URL endpoint
      const frontCardUploadUrl = frontCardResponse.data.response;
      
      await fetch(frontCardUploadUrl, {
        method: 'PUT',
        body: frontCard,
        headers: {
          'Content-Type': frontCard.type,
        },
      });

      const frontCardUrl = frontCardUploadUrl.split('?')[0];
      console.log('Front ID uploaded:', frontCardUrl);

      // Upload Back Card to S3
      const backCardResponse = await Axios.get('/s3service'); // S3 presigned URL endpoint
      const backCardUploadUrl = backCardResponse.data.response;
      
      await fetch(backCardUploadUrl, {
        method: 'PUT',
        body: backCard,
        headers: {
          'Content-Type': backCard.type,
        },
      });

      const backCardUrl = backCardUploadUrl.split('?')[0];
      console.log('Back ID uploaded:', backCardUrl);

      // Submit the form data
      const body = {
        id,
        companyName,
        frontCardUrl,
        backCardUrl,
      };

      const response = await userAxios.post('/submit-verification', body);
      
      if (response.data.status === true) {
        setTimeout(() => {
          navigate('/'); // Replace '/home' with your home route
        }, 5000);
      } else {
        console.error('Error submitting form:', response.data.message);
      }
    } catch (error) {
      console.error('Error uploading images or submitting form:', error);
    }
  };

  const isSubmitEnabled = frontCard && backCard;

  if (loadError) {
    return <div>Error loading Google Maps API</div>;
  }

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <VerificationHeader />
      <div className="min-h-screen flex flex-col items-center justify-center">
        {step === 1 && (
          <div className="w-full max-w-md p-6">
            <h2 className="text-2xl font-bold text-center mb-4">Verify your account</h2>
            <p className="text-center mb-6">
              Search for your company below and proceed to verify your account.
            </p>
            <div className="mb-4">
              <input
                type="text"
                id="autocomplete-input"
                className="w-full border p-2 rounded"
                placeholder="Search for your company"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <button
              className="w-full bg-blue-600 text-white py-2 rounded"
              onClick={handleNextStep}
              disabled={!companyName}
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Email Verification */}
        {step === 2 && !useAlternativeMethod && (
          <div className="w-full max-w-md p-6">
            <h2 className="text-2xl font-bold text-center mb-4">Verify your email</h2>
            <p className="text-center mb-6">
              To complete the verification, please enter your email address associated with <strong>{companyName}</strong>.
            </p>
            <div className="mb-4">
              <input
                type="email"
                className={`w-full border p-2 rounded ${emailError ? 'border-red-500' : ''}`}
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>} {/* Show email validation error */}
            </div>
            <button
              className="w-full bg-blue-600 text-white py-2 rounded"
              onClick={handleSendEmail}
              disabled={!email || !!emailError} // Disable button if email is empty or has errors
            >
              Submit
            </button>
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">Don’t have a company email?</p>
              <button
                className="text-blue-600 underline mt-2"
                onClick={handleAlternativeMethod}
              >
                Try alternative method
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Upload ID */}
        {step === 3 && useAlternativeMethod && (
          <div className="w-full max-w-5xl grid grid-cols-2 gap-8 p-6">
            <div className="border p-6 rounded bg-gray-50">
              <h2 className="text-2xl font-bold mb-4">Securely upload your ID</h2>
              <p className="mb-6">
                To join the platform, we first have to review proof of your academic or work status.
              </p>
            </div>

            <div className="border p-6 rounded bg-gray-50">
              <h2 className="text-2xl font-bold text-center mb-6">Upload your ID</h2>
              <div className="mb-4">
                <label className="block text-center mb-2">FRONT OF CARD</label>
                <div className="border-dashed border-2 border-gray-300 p-4 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="frontCard"
                    onChange={(e) => handleFileUpload(e, setFrontCard, setFrontCardPreview)}
                  />
                  <label htmlFor="frontCard" className="cursor-pointer">
                    {frontCardPreview ? (
                      <img src={frontCardPreview} alt="Front Card Preview" className="h-24 mx-auto" />
                    ) : (
                      <span>+</span>
                    )}
                  </label>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-center mb-2">BACK OF CARD</label>
                <div className="border-dashed border-2 border-gray-300 p-4 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="backCard"
                    onChange={(e) => handleFileUpload(e, setBackCard, setBackCardPreview)}
                  />
                  <label htmlFor="backCard" className="cursor-pointer">
                    {backCardPreview ? (
                      <img src={backCardPreview} alt="Back Card Preview" className="h-24 mx-auto" />
                    ) : (
                      <span>+</span>
                    )}
                  </label>
                </div>
              </div>
              <button
                className={`w-full py-2 rounded ${
                  isSubmitEnabled ? 'bg-blue-600 text-white' : 'bg-gray-400 text-gray-700'
                }`}
                disabled={!isSubmitEnabled}
                onClick={handleFileSubmit}
              >
                Continue
              </button>
            </div>
          </div>
        )}
         {isSubmitting && (
          <div className="w-full text-center p-6">
            <h2 className="text-xl font-bold">Please wait for user verification...</h2>
          </div>
        )}
      </div>
      <VerificationFooter />
    </>
  );
};

export default VerificationPage;
