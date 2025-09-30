import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import adminAxios from '../Utils/axios'; // Import your axios instance

// Card Component
const Card = ({ icon, title, value, route }) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(route); // Navigate to the specified route
  };

  return (
    <div 
      onClick={handleNavigation} 
      className="cursor-pointer flex items-center justify-between bg-white shadow-lg rounded-lg p-16 w-full max-w-xs"
    >
      <div className="flex items-center">
        <div className="text-3xl mr-4">{icon}</div>
        <div>
          <h3 className="text-2xl font-bold">{value}</h3>
        </div>
      </div>
    </div>
  );
};

// ChannelRow Component for displaying seller data
const ChannelRow = ({ logo, name, productsCount, webUrl }) => {
  return (
    <tr className="border-b">
      <td className="py-4 px-6">
        <img src={logo || 'https://via.placeholder.com/40'} alt={name} className="w-10 h-10 rounded-full" />
      </td>
      <td className="py-4 px-6">{name}</td>
      <td className="py-4 px-6">{productsCount}</td>
      <td className="py-4 px-6">
        <a href={webUrl} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
          Visit Website
        </a>
      </td>
    </tr>
  );
};

const Dashboard = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch sellers data from API
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await adminAxios.get('/allsellerdata'); // Replace with your actual API endpoint
        setSellers(response.data.sellerdata); // Assuming response.data contains seller data with product counts
        setLoading(false);
      } catch (err) {
        console.error("Error fetching sellers:", err);
        setError("Failed to fetch sellers");
        setLoading(false);
      }
    };

    fetchSellers();
  }, []);

  return (
    <div className="p-20">
      {/* Card Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card icon="👥" title="Total Users" value="Total Users" route="/admin/users" />
        <Card icon="🛒" title="Card details" value="Card details" route="/admin/cards" />
        <Card icon="🛍️" title="Create seller" value="Seller details" route="/admin/seller" />
        <Card icon="🛍️" title="Add products" value="Products" route="/admin/products" />
        <Card icon="👁️" title="Promocodes" value="Promocodes" route="/admin/promocode" />
        <Card icon="👁️" title="Deleted accounts" value="Deleted accounts" route="/admin/deleted-user" />
        <Card icon="👁️" title="Redirections" value="Redirections" route="/admin/redirection" />
      </div>

      {/* Top Sellers Section */}
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Top Sellers</h2>
        {loading ? (
          <p>Loading sellers...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-4 px-6 text-left">Logo</th>
                <th className="py-4 px-6 text-left">Name</th>
                <th className="py-4 px-6 text-left">Products</th>
                <th className="py-4 px-6 text-left">Website</th>
              </tr>
            </thead>
            <tbody>
              {sellers.map(({ seller, products }) => (
                <ChannelRow
                  key={seller._id}
                  logo={seller.logo}
                  name={seller.name}
                  productsCount={products.length} // Count of products
                  webUrl={seller.webUrl} // Website URL
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
