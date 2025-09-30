import React, { useState, useEffect } from 'react';
import adminAxios from '../Utils/axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const PromoCodeDetailsPage = () => {
    const [sellers, setSellers] = useState([]);
    const [selectedSeller, setSelectedSeller] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch data from API
    useEffect(() => {
        const fetchSellers = async () => {
            try {
                setLoading(true);
                const response = await adminAxios.get('/allsellerdata'); // Replace with your API endpoint
                const formattedSellers = response.data.sellerdata.map(item => ({
                    ...item.seller, // spread the seller object
                    products: item.products // add products to seller
                }));
                console.log(formattedSellers);

                setSellers(formattedSellers);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch seller data');
                setLoading(false);
            }
        };

        fetchSellers();
    }, []);

    const handleViewDetails = (seller) => {
        setSelectedSeller(seller);
        setShowModal(true);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <>
            <Header />
            <div className="container max-w-screen-xl h-screen mx-auto p-10">
                <h1 className="text-2xl font-bold mb-4">Seller List</h1>

                <table className="table-auto w-full text-left">
                    <thead>
                        <tr>
                            <th className="px-4 py-2">Seller Name</th>
                            <th className="px-4 py-2">Location</th>
                            <th className="px-4 py-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sellers.map((seller) => (
                            <tr key={seller.id}>
                                <td className="px-4 py-2">{seller.name}</td>
                                <td className="px-4 py-2">{seller.location}</td>
                                <td className="px-4 py-2">
                                    <button
                                        className="bg-blue-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
                                        onClick={() => handleViewDetails(seller)}
                                    >
                                        View
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Modal for Seller's Products and Promo Codes */}
                {showModal && selectedSeller && (
  <div className="fixed z-10 inset-0 overflow-y-auto">
    <div className="flex items-center justify-center min-h-screen p-4 text-center">
      <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
      <div className="inline-block bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
        <div className="px-6 py-5">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Seller Details</h2>

          {/* Seller Logo, Location, and Website */}
          <div className="mb-6">
            {selectedSeller.logo ? (
              <img
                src={selectedSeller.logo}
                alt={selectedSeller.name}
                className="w-32 h-32 object-cover rounded-full mb-4 mx-auto"
              />
            ) : (
              <p className="text-gray-600">No image available</p>
            )}
            <div className="text-center">
              <p className="text-lg"><strong>Location:</strong> {selectedSeller.location}</p>
              <p className="text-lg"><strong>Email:</strong> {selectedSeller.email}</p>
              {selectedSeller.webUrl && (
                <p className="text-lg">
                  <strong>Website:</strong> 
                  <a
                    href={selectedSeller.webUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline ml-1"
                  >
                  Go to Link
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Products Section */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-700">Products</h3>
            {selectedSeller.products && selectedSeller.products.length > 0 ? (
              <ul className="space-y-4">
                {selectedSeller.products.map((product) => (
                  <li key={product._id} className="bg-gray-100 p-4 rounded-lg shadow-md">
                    <div className="flex items-center">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg mr-4"
                        />
                      ) : (
                        <p>No product image</p>
                      )}
                      <div>
                        <p className="text-lg font-semibold">{product.name}</p>
                        <p className="text-sm text-gray-600">{product.description}</p>
                        <p className="text-sm"><strong>Category:</strong> {product.category}</p>
                        <p className="text-sm"><strong>Promo Code:</strong> {product.promocode}</p>
                        <p className="text-sm"><strong>Promo Expiration:</strong> {new Date(product.promoCodeExpiration).toLocaleString()}</p>
                        {product.redirectionUrl && (
                          <p className="text-sm">
                            <strong>Redirection URL:</strong> 
                            <a
                              href={product.redirectionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-500 hover:underline"
                            >
                             Go to Link
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">No products available</p>
            )}
          </div>

          <div className="flex justify-center">
            <button
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}



            </div>
            <Footer />
        </>
    );
};

export default PromoCodeDetailsPage;
