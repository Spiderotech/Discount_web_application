import React, { useState, useEffect } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import adminAxios from '../../Admin/Utils/axios';
import { useNavigate } from 'react-router-dom';
import { useSelector } from "react-redux";
import sellerAxios from '../Utils/axios';

type RootState = {
  seller: {
    value: {
      id: string | null;
      email: string | null;
      image: string | null;
      access_token: string;
      refresh_token: string;
    };
  };
};

const Productdetailpage = () => {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const sellerdata = useSelector((state: RootState) => state.seller.value);

    const id=sellerdata.id

    // Fetch products with redirection count
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await sellerAxios.get('/getsellerproduct?id=' + id); // API endpoint to fetch products
                setProducts(response.data.profiledata);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch products');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleViewDetails = (product) => {
        setSelectedProduct(product);
        setShowModal(true);
    };

    return (
        <>
            <Header />
            <div className="container max-w-screen-xl mx-auto p-4">
                <h1 className="text-2xl font-bold mb-4">Products with Redirection Count</h1>

                {loading ? (
                    <p>Loading products...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <table className="table-auto w-full text-left">
                        <thead>
                            <tr>
                                <th className="px-4 py-2">Image</th>
                                <th className="px-4 py-2">Product Name</th>
                                <th className="px-4 py-2">Description</th>
                                <th className="px-4 py-2">Redirection Count</th>
                                <th className="px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td className="px-4 py-2">
                                        <img src={product.image} alt={product.name} className="w-16 h-16" />
                                    </td>
                                    <td className="px-4 py-2">{product.name}</td>
                                    <td className="px-4 py-3 ">{product.description}</td>
                                    <td className="px-4 py-2">{product.redirectionCount}</td>
                                    <td className="px-4 py-2">
                                        <button
                                            className="bg-blue-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
                                            onClick={() => handleViewDetails(product)}
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {/* Modal for Product Details */}
                {showModal && selectedProduct && (
                    <div className="fixed z-10 inset-0 overflow-y-auto">
                        <div className="flex items-center justify-center min-h-screen p-4 text-center">
                            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
                            <div className="inline-block bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:max-w-lg sm:w-full">
                                <div className="px-4 py-5 sm:p-6">
                                    <h2 className="text-2xl font-bold mb-4">Product Details</h2>
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.name}
                                        className="w-32 h-32 mx-auto mb-4"
                                    />
                                    <p className="mb-4">
                                        <strong>Product Name:</strong> {selectedProduct.name}
                                    </p>
                                    <p className="mb-4">
                                        <strong>Description:</strong> {selectedProduct.description}
                                    </p>
                                   
                                    <p className="mb-4">
                                        <strong>Promocode:</strong> {selectedProduct.promocode}
                                    </p>
                                    <p className="mb-4">
                                        <strong>Redirection URL:</strong> <a href={selectedProduct.redirectionUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Go to Link</a>
                                    </p>
                                    <p className="mb-4">
                                        <strong>Redirection Count:</strong> {selectedProduct.redirectionCount}
                                    </p>
                                    <div className="flex justify-between">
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

export default Productdetailpage;
