import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import SellerDetailCard from '../Components/Sellerdetailcard';
import OfferCard from '../Components/OfferCard';
import userAxios from '../Utils/axios';

const ProductPage = () => {
  const { sellerId } = useParams(); // Get sellerId from the URL
  const [sellerData, setSellerData] = useState(null); // State to store seller data
  const [products, setProducts] = useState([]); // State to store products
  const [loading, setLoading] = useState(true); // State to handle loading
  const [error, setError] = useState(null); // State to handle errors

  // Fetch seller and product data from backend
  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        const response = await userAxios.get('/serller-products?id=' + sellerId); // Replace with actual backend API
        setSellerData(response.data.sellerproductdata.seller); // Set the seller data
        setProducts(response.data.sellerproductdata.products); 
        console.log(response.data.seller);
        // Set the products
        setLoading(false);
      } catch (err) {
        console.error('Error fetching seller data:', err);
        setError('Failed to fetch seller data');
        setLoading(false);
      }
    };

    fetchSellerData();
  }, [sellerId]); // Fetch data whenever sellerId changes

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Calculate the number of pages
  const totalPages = Math.ceil((products?.length || 0) / itemsPerPage);

// Get the products for the current page
const currentProducts = products?.length
  ? products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
  : [];

  const handleNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  // If loading, show a loading message
  if (loading) {
    return <div className="flex justify-center mt-8">Loading...</div>;
  }

  // If there's an error, display it
  if (error) {
    return <div className="flex justify-center mt-8">{error}</div>;
  }

  return (
    <>
      <Header />

      <div className="flex p-10">
        {/* Left Side: Seller Detail Card (Fixed/Sticky) */}
        <div className="w-1/3 p-5">
          <div className="sticky top-0">
            {/* Pass the seller data to the SellerDetailCard component */}
            <SellerDetailCard seller={sellerData} />
          </div>
        </div>

        {/* Right Side: Scrollable Offer Cards in Grid with Pagination */}
        <div className="w-2/3 h-screen overflow-y-scroll p-5">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {currentProducts.map((product) => (
              <OfferCard
                key={product._id}
                title={product.name}
                description={product.description}
                image={product.image}
                altText={product.name}
                link={product.redirectionUrl}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex justify-between mt-6">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded bg-blue-500 text-white font-semibold ${currentPage === 1 && 'opacity-50 cursor-not-allowed'}`}
            >
              Previous
            </button>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded bg-blue-500 text-white font-semibold ${currentPage === totalPages && 'opacity-50 cursor-not-allowed'}`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProductPage;
