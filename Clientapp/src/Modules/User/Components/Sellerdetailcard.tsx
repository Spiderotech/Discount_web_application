import React, { useState } from 'react';

const SellerDetailCard = ({ seller }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!seller) {
    return null; // Return nothing if there is no seller data yet
  }

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };

  const truncatedDescription = seller.description.slice(0, 100); // Truncate the description to the first 100 characters

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
      {/* Logo and Banner */}
      <div className="p-6 flex flex-col items-start">
        <div className="flex items-center">
          <img src={seller.logo} alt={`${seller.name} Logo`} className="h-14 w-14 rounded-full mr-4" />
          <h2 className="text-2xl font-bold">{seller.name}</h2>
        </div>
        <div className="mt-4">
          <img src={seller.bannerImage} alt={seller.name} className="w-full object-cover" />
        </div>
      </div>

      {/* Description and Read More Link */}
      <div className="p-6">
        <p className="text-gray-700">
          {isExpanded ? seller.description : `${truncatedDescription}...`}
        </p>
        <button onClick={toggleReadMore} className="text-blue-500 font-semibold mt-2">
          {isExpanded ? 'Read less' : 'Read more'}
        </button>
      </div>
    </div>
  );
};

export default SellerDetailCard;
