import React, { useState, useEffect } from 'react';
import adminAxios from '../Utils/axios';
import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const ProductDetailPage = () => {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch products from the backend
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await adminAxios.get('/allproductdata'); // Update with your API endpoint
                setProducts(response.data.productdata);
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

    const handleDeleteProduct = async (productId) => {
        console.log(productId);
        
        try {
            await adminAxios.post(`/api/products/${productId}`); // Update with your API endpoint
            setProducts(products.filter(product => product.id !== productId));
            setShowModal(false);
            console.log(`Product with id ${productId} deleted.`);
        } catch (err) {
            console.error('Failed to delete product:', err);
        }
    };

    const handleAddProduct = () => {
        navigate('/admin/product-creation'); // Redirect to the Add Product page
    };

    return (
        <>
            <Header />
            <div className="container max-w-screen-xl h-screen mx-auto p-4">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Product List</h1>
                    <button
                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                        onClick={handleAddProduct}
                    >
                        Add Product
                    </button>
                </div>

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
                                    <td className="px-4 py-2">{product.description}</td>
                                    <td className="px-4 py-2">
                                        <button
                                            className="bg-blue-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
                                            onClick={() => handleViewDetails(product)}
                                        >
                                            View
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
                                        <strong>Seller:</strong> {selectedProduct.sellerId.name}
                                    </p>
                                    <p className="mb-4">
                                        <strong>Promocode:</strong> {selectedProduct.promocode}
                                    </p>
                                    <p className="mb-4">
                                        <strong>Online Status:</strong> {selectedProduct.online ? "Online" : "Offline"}
                                    </p>
                                    <p className="mb-4">
                                        <strong>Redirection URL:</strong> <a href={selectedProduct.redirectionUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Go to Link</a>
                                    </p>
                                    <div className="flex justify-between">
                                        <button
                                            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                                            onClick={() => handleDeleteProduct(selectedProduct.id)}
                                        >
                                            Delete Product
                                        </button>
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

export default ProductDetailPage;
