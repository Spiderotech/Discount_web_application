import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Axios from "../Utils/Service/axios";
import adminAxios from '../Utils/axios';
import sellerAxios from '../../Seller/Utils/axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Select from 'react-select';

// Validation schema using Yup
const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  seller: yup.string().required('Seller is required'),
  category: yup.string().required('Category is required'),
  discountType: yup.boolean().required('Discount type is required'),
  productImage: yup.mixed().required('Product image is required'),
  productUrl: yup.string().url('Enter a valid URL').required('Product URL is required'), // New URL validation
});

const ProductCreationPage = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [sellers, setSellers] = useState([]); // State to store sellers
  const [imagePreview, setImagePreview] = useState(null); 

  // Setup form with react-hook-form and yup validation
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Fetch sellers from backend
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await sellerAxios.get('/getallseller'); // Make sure your API endpoint is correct
        setSellers(response.data.sellerdata);
      } catch (error) {
        console.error('Error fetching sellers:', error);
        setErrorMessage('Failed to load sellers.');
      }
    };

    fetchSellers();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setValue('productImage', file, { shouldValidate: true });
      
      // Set the image preview
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
    }
  };

  const onSubmit = async (data: any) => {
    try {
      // Upload Product Image to S3
      const imageResponse = await Axios.get('/s3service');
      const uploadUrl = imageResponse.data.response;

      const imageUploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        body: data.productImage,
        headers: {
          'Content-Type': data.productImage.type,
        },
      });

      if (!imageUploadResponse.ok) {
        throw new Error('Image upload failed.');
      }

      const imageUrl = uploadUrl.split('?')[0];
      console.log('Product image uploaded:', imageUrl);

      // Prepare the body data for submission
      const body = {
        title: data.title,
        description: data.description,
        seller: data.seller,
        category: data.category,
        discountType: data.discountType,
        productImage: imageUrl,
        productUrl: data.productUrl, // Include the product URL
      };

      console.log('Form body:', body);

      // Submit the form data
      const response = await adminAxios.post('/addproductdata', body);

      if (response.data.status === true) {
        console.log('Form submission successful');
        // Reset form or navigate to a success page
      } else {
        console.log('Error submitting form:', response.data.message);
      }
    } catch (error) {
      console.error('Error uploading image or submitting form:', error);
      setErrorMessage('There was an error submitting the form. Please try again.');
    }
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      display: 'flex',
    }),
    option: (provided) => ({
      ...provided,
      display: 'flex',
      alignItems: 'center',
    }),
    singleValue: (provided) => ({
      ...provided,
      display: 'flex',
      alignItems: 'center',
    }),
  };

  return (
    <>
      <Header />
      <div className="container mx-auto p-20">
        <h1 className="text-2xl font-bold mb-4">Create New Product</h1>
        {errorMessage && <p className="text-red-500 mb-4">{errorMessage}</p>}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Title */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Title</label>
            <input
              type="text"
              {...register('title')}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Product Title"
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
            <textarea
              {...register('description')}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Product Description"
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
            )}
          </div>

          {/* Product URL */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Product URL</label>
            <input
              type="text"
              {...register('productUrl')}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Product URL"
            />
            {errors.productUrl && <p className="text-red-500 text-xs mt-1">{errors.productUrl.message}</p>}
          </div>

          {/* Seller Selection */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Seller</label>
            <Select
              options={sellers.map((seller) => ({
                value: seller._id,
                label: (
                  <div className="flex items-center">
                    <img
                      src={seller.logo}
                      alt={seller.name}
                      className="h-8 w-8 rounded-full mr-2"
                    />
                    {seller.name}
                  </div>
                ),
              }))}
              styles={customStyles}
              onChange={(option) => setValue('seller', option.value, { shouldValidate: true })} // Update to only store the value
            />
            {errors.seller && <p className="text-red-500 text-xs mt-1">{errors.seller.message}</p>}
          </div>

          {/* Category Selection */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
            <select
              {...register('category')}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="" disabled>
                Select Category
              </option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="home_appliances">Home Appliances</option>
              <option value="books">Books</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>
            )}
          </div>

          {/* Discount Option */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Discount Type</label>
            <div className="flex items-center">
              <label className="mr-4">
                <input
                  type="radio"
                  value="true"
                  {...register('discountType')}
                  name="discountType"
                />
                Online
              </label>
              <label>
                <input
                  type="radio"
                  value="false"
                  {...register('discountType')}
                  name="discountType"
                />
                Offline
              </label>
            </div>
            {errors.discountType && (
              <p className="text-red-500 text-xs mt-1">{errors.discountType.message}</p>
            )}
          </div>

          {/* Product Image Upload */}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">Product Image</label>
            <input
              type="file"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-orange-600 hover:file:bg-blue-100"
            />
            {errors.productImage && (
              <p className="text-red-500 text-xs mt-1">{errors.productImage.message}</p>
            )}
          </div>
          {/* Image Preview */}
          {imagePreview && (
              <div className="mt-4">
                <img
                  src={imagePreview}
                  alt="Product Preview"
                  className="max-w-xs rounded-lg"
                />
              </div>
            )}

          {/* Submit Button */}
          <div className="mb-4">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Create Product
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default ProductCreationPage;
