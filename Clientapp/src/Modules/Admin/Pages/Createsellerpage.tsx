import React, { useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import Axios from "../Utils/Service/axios"
import sellerAxios from '../../Seller/Utils/axios';

// Category list
const categories = ['Learning', 'Entertainment', 'Fashion', 'Technology', 'Personal Care'];

// Validation schema using yup
const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(3, 'Name must be at least 3 characters'),
  description: yup.string().required('Description is required'),
  location: yup.string().required('Location is required'),
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
  logo: yup.mixed().required('Logo is required'),
  bannerImage: yup.mixed().required('Banner Image is required'),
  webUrl: yup.string().url('Enter a valid URL').required('Web URL is required'),
  selectedCategories: yup.array().min(1, 'At least one category must be selected'),
});

const CreateSellerPage = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  
  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    let updatedCategories = [...selectedCategories];
    if (checked) {
      updatedCategories.push(value);
    } else {
      updatedCategories = updatedCategories.filter(category => category !== value);
    }
    setSelectedCategories(updatedCategories);
    setValue('selectedCategories', updatedCategories);  // set value for form validation
  };

  const onSubmit = async (data: any) => {
    try {
      // Validate that both logo and banner images are selected
      if (!data.logo || data.logo.length === 0) {
        console.log("Error: Logo is required");
        return;
      }
      if (!data.bannerImage || data.bannerImage.length === 0) {
        console.log("Error: Banner Image is required");
        return;
      }
  
      // Upload Logo to S3
      const logoResponse = await Axios.get("/s3service");
      const logoUploadUrl = logoResponse.data.response;
      console.log(logoUploadUrl);
  
      const logoFile = data.logo[0];  // Assuming logo is a single file
      const logoUploadResponse = await fetch(logoUploadUrl, {
        method: "PUT",
        body: logoFile,
        headers: {
          "Content-Type": logoFile.type,  // Use the file's actual content type
        },
      });
  
      if (!logoUploadResponse.ok) {
        throw new Error("Failed to upload logo");
      }
  
      const logoUrl = logoUploadUrl.split("?")[0];
      console.log("Logo uploaded:", logoUrl);
  
      // Upload Banner Image to S3
      const bannerResponse = await Axios.get("/s3service");
      const bannerUploadUrl = bannerResponse.data.response;
  
      const bannerFile = data.bannerImage[0];  // Assuming bannerImage is a single file
      const bannerUploadResponse = await fetch(bannerUploadUrl, {
        method: "PUT",
        body: bannerFile,
        headers: {
          "Content-Type": bannerFile.type,  // Use the file's actual content type
        },
      });
  
      if (!bannerUploadResponse.ok) {
        throw new Error("Failed to upload banner");
      }
  
      const bannerUrl = bannerUploadUrl.split("?")[0];
      console.log("Banner uploaded:", bannerUrl);
  
      // Prepare the body data for submission
      const body = {
        name: data.name,
        description: data.description,
        location: data.location,
        username: data.username,
        password: data.password,
        logo: logoUrl,
        bannerImage: bannerUrl,
        webUrl: data.webUrl,
        selectedCategories: selectedCategories,  // Use the selected categories state
      };
  
      console.log("Form body:", body);
  
      // Submit the form data
      const response = await sellerAxios.post("/createseller", body);
  
      if (response.data.status === true) {
        console.log("Form submission successful");
        // navigate to a success page or handle success logic
      } else {
        console.log("Error submitting form:", response.data.message);
      }
    } catch (error) {
      console.error("Error uploading images or submitting form:", error);
    }
  };
  

  return (
    <>
      <Header />
      <div className="container max-w-screen-lg mx-auto p-20">
        <h2 className="text-2xl font-bold mb-4">Create Seller</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input 
              type="text" 
              id="name" 
              {...register('name')} 
              className="mt-1 block w-full p-2 border rounded-md"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea 
              id="description" 
              {...register('description')} 
              className="mt-1 block w-full p-2 border rounded-md"
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
            <input 
              type="text" 
              id="location" 
              {...register('location')} 
              className="mt-1 block w-full p-2 border rounded-md"
            />
            {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>}
          </div>
          <div className="mb-4">
            <label htmlFor="webUrl" className="block text-sm font-medium text-gray-700">Web URL</label>
            <input 
              type="text" 
              id="webUrl" 
              {...register('webUrl')} 
              className="mt-1 block w-full p-2 border rounded-md"
            />
            {errors.webUrl && <p className="text-red-500 text-sm mt-1">{errors.webUrl.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="logo" className="block text-sm font-medium text-gray-700">Logo</label>
            <input 
              type="file" 
              id="logo" 
              {...register('logo')} 
              className="mt-1 block w-full p-2 border rounded-md"
              accept="image/*"
            />
            {errors.logo && <p className="text-red-500 text-sm mt-1">{errors.logo.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="bannerImage" className="block text-sm font-medium text-gray-700">Banner Image</label>
            <input 
              type="file" 
              id="bannerImage" 
              {...register('bannerImage')} 
              className="mt-1 block w-full p-2 border rounded-md"
              accept="image/*"
            />
            {errors.bannerImage && <p className="text-red-500 text-sm mt-1">{errors.bannerImage.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
            <input 
              type="text" 
              id="username" 
              {...register('username')} 
              className="mt-1 block w-full p-2 border rounded-md"
            />
            {errors.username && <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              id="password" 
              {...register('password')} 
              className="mt-1 block w-full p-2 border rounded-md"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Select Categories</label>
            {categories.map((category) => (
              <div key={category} className="flex items-center mb-2">
                <input 
                  type="checkbox" 
                  id={category} 
                  value={category} 
                  onChange={handleCategoryChange} 
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                />
                <label htmlFor={category} className="ml-2 block text-sm text-gray-900">{category}</label>
              </div>
            ))}
            {errors.selectedCategories && <p className="text-red-500 text-sm mt-1">{errors.selectedCategories.message}</p>}
          </div>

          <button 
            type="submit" 
            className="px-4 py-2 bg-blue-500 text-white font-bold rounded-md"
          >
            Create Seller
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default CreateSellerPage;
