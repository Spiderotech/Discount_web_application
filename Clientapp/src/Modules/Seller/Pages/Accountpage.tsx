import React, { useState, useEffect } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import sellerAxios from '../Utils/axios';
import { useSelector } from "react-redux";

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

const Accountpage = () => {
    const [sellerDetails, setSellerDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const sellerdata = useSelector((state: RootState) => state.seller.value);

    const id=sellerdata.id

    // Fetch seller details
    useEffect(() => {
        const fetchSellerDetails = async () => {
            try {
                setLoading(true);
                const response = await sellerAxios.get('/getsellerprofile?id=' + id); // Update with the correct API endpoint
                setSellerDetails(response.data.profiledata);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch seller details');
                setLoading(false);
            }
        };
        fetchSellerDetails();
    }, []);

    return (
        <>
            <Header />
            <div className="container max-w-screen-xl mx-auto p-4">
                <h1 className="text-2xl font-bold mb-4">Account Details</h1>

                {loading ? (
                    <p>Loading seller details...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : sellerDetails ? (
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="flex justify-center mb-4">
                            <img
                                src={sellerDetails.logo}
                                alt={sellerDetails.name}
                                className="w-32 h-32 rounded-full"
                            />
                        </div>
                        <h2 className="text-xl font-bold mb-4">{sellerDetails.name}</h2>
                        <p className="mb-2"><strong>Email:</strong> {sellerDetails.email}</p>
                        <p className="mb-2"><strong>Location:</strong> {sellerDetails.location}</p>
                        <p className="mb-2"><strong>Description:</strong> {sellerDetails.description}</p>
                        <p className="mb-2"><strong>Website:</strong> <a href={sellerDetails.webUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{sellerDetails.webUrl}</a></p>
                        <p className="mb-2"><strong>Categories:</strong> {sellerDetails.category.join(', ')}</p>
                    </div>
                ) : (
                    <p>No seller details available</p>
                )}
            </div>
            <Footer />
        </>
    );
};

export default Accountpage;
