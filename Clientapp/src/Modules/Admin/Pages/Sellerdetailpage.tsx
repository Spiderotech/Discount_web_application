import React, { useState, useEffect } from 'react';
import adminAxios from '../Utils/axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useNavigate } from 'react-router-dom';

const SellerDetailPage = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true); // For loading state
  const [error, setError] = useState(null); // For error handling

  // Fetch sellers with products
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await adminAxios.get('allsellerdata'); // Update the API endpoint as per your backend route
        setSellers(response.data.sellerdata); // Assuming response.data contains the seller data with products
        console.log(response.data.sellerdata);
        
        setLoading(false);
      } catch (err) {
        console.error("Error fetching sellers:", err);
        setError("Failed to fetch sellers");
        setLoading(false);
      }
    };

    fetchSellers();
  }, []);

  const openModal = (sellerData) => {
    setSelectedSeller(sellerData);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSeller(null);
  };

  const handleAddProduct = () => {
    navigate('/admin/seller-creation'); // Redirect to the Add Seller page
  };

  return (
    <>
      <Header />
      <main className="p-20">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold mb-6">Seller Details</h1>
          <button
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            onClick={handleAddProduct}
          >
            Add Seller
          </button>
        </div>

        {/* Loading and Error Handling */}
        {loading ? (
          <p>Loading sellers...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sellers.map((sellerData) => (
              <div key={sellerData.seller._id} className="bg-white shadow-md rounded-lg p-4">
                <img src={sellerData.seller.logo || 'https://via.placeholder.com/80'} alt={sellerData.seller.name} className="w-20 h-20 rounded-full mb-4" />
                <h2 className="text-xl font-bold">{sellerData.seller.name}</h2>
                <p className="text-gray-600">{sellerData.seller.email}</p>
                <p className="text-gray-600">{sellerData.seller.location}</p>
                <button
                  onClick={() => openModal(sellerData)}
                  className="mt-4 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                >
                  View Products
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Modal to show Seller's Products */}
        {isModalOpen && selectedSeller && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-11/12 md:w-2/3 lg:w-1/2">
              <h2 className="text-2xl font-bold mb-4">{selectedSeller.seller.name}'s Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {selectedSeller.products.length > 0 ? (
                  selectedSeller.products.map((product) => (
                    <div key={product._id} className="bg-gray-100 p-4 rounded-lg shadow">
                      <img src={product.image || 'https://via.placeholder.com/150'} alt={product.name} className="w-full h-32 object-cover rounded mb-4" />
                      <h3 className="text-lg font-bold">{product.name}</h3>
                      <p className="text-gray-600">{product.description}</p>
                    </div>
                  ))
                ) : (
                  <p>No products available for this seller.</p>
                )}
              </div>
              <button
                onClick={closeModal}
                className="mt-6 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default SellerDetailPage;
