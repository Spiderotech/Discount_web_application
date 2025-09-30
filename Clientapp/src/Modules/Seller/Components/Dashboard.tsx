import React from 'react';
import { useNavigate } from 'react-router-dom';

// Card Component
const Card = ({ icon, title, value, route }) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(route); // Navigate to the specified route
  };
  return (
    <div
      onClick={handleNavigation}
      className="cursor-pointer flex items-center justify-between bg-white shadow-lg rounded-lg p-16 w-full max-w-xs">
      <div className="flex items-center">
        <div className="text-3xl mr-4">{icon}</div>
        <div>
          <h3 className="text-2xl font-bold">{value}</h3>

        </div>
      </div>

    </div>
  );
};




const Dashboard = () => {
  return (
    <div className="p-20">
      {/* Card Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card icon="👥" title="Total Users" value="Promo Codes" route="/sellers/product-promocode" />
        <Card icon="🛒" title="Card details" value="Redirection details" route="/sellers/product-redirection" />
        <Card icon="🛍️" title="Create seller" value="Account details" route="/sellers/account" />


      </div>



    </div>
  );
};

export default Dashboard;
