import React from 'react';

const Sellercard = ({ banner, logo, description, altText, onClick }) => {
  return (
    <div 
      className="max-w-sm bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer"
      onClick={onClick} // Handle click to navigate to seller's product page
    >
      {/* Banner Image */}
      <img 
        src={banner} 
        alt={altText} 
        className="w-full h-64 object-cover" 
      />

      {/* Logo and Description Section */}
      <div className="text-center p-6">
        <img 
          src={logo} 
          alt={`${altText} Logo`} 
          className="mx-auto h-16 mb-4" 
        />
        <p className="text-xl font-bold">{description}</p>
      </div>
    </div>
  );
};

export default Sellercard;
