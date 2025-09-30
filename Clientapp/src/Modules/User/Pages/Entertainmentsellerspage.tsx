import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Sellercard from '../Components/Sellercard';
import { useNavigate } from 'react-router-dom';
import userAxios from '../Utils/axios';

const Entertainmentsellerspage = () => {

    const [sellers, setSellers] = useState([]); // State to hold seller data
    const [loading, setLoading] = useState(true); // State to handle loading
    const [error, setError] = useState(null); // State to handle 
    const navigate = useNavigate();

    // Fetch seller data from the API
    useEffect(() => {
        const fetchSellers = async () => {
            try {
                const response = await userAxios.get('sellerdata-entertainment'); // Update the API endpoint if necessary
                setSellers(response.data.sellerdata); // Assuming the seller data is in response.data.sellerdata
                setLoading(false);
            } catch (err) {
                console.error("Error fetching sellers:", err);
                setError("Failed to fetch sellers");
                setLoading(false);
            }
        };

        fetchSellers();
    }, []);

    // Display loading message while fetching data
    if (loading) {
        return <div className='flex justify-center mt-8'>Loading...</div>;
    }

    // Display error message if the API call fails
    if (error) {
        return <div className='flex justify-center mt-8'>{error}</div>;
    }
    return (
        <>
            <Header />
            {/* Heading Section */}
            <div className='flex justify-center bg-gradient-to-r from-orange-300 to-yellow-200 py-10'>
                <h1 className='text-4xl font-bold text-orange-800'>Entertainment & Lifestyle</h1>
            </div>

            {/* Seller cards */}
            <div className='flex justify-center mt-8 p-10'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                    {sellers.map((sellerData, index) => {
                        const { seller } = sellerData; // Destructure seller object from sellerData
                        return (
                            <Sellercard
                                key={seller._id}
                                banner={seller.bannerImage} // Passing banner image
                                logo={seller.logo} // Passing logo image
                                description={seller.description} // Passing description
                                altText={seller.name} // Passing seller name as alt text
                                onClick={() => navigate(`/seller-products/${seller._id}`)}
                            />
                        );
                    })}
                </div>
            </div>


            <Footer />
        </>
    );
};

export default Entertainmentsellerspage;
