import React from 'react';

const OfferCard = ({ title, description, image, altText, link }) => {
  return (
    <div className="bg-white h-96 rounded-lg shadow-lg overflow-hidden flex flex-col">
      {/* Image Section */}
      {image && (
        <div className="h-40 w-full">
          <img 
            src={image} 
            alt={altText} 
            className="w-full h-full object-cover" 
          />
        </div>
      )}

      {/* Offer Content */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          {/* Offer Title */}
          {title && (
            <h3 className="mt-2 text-orange-600 font-bold text-lg">{title}</h3>
          )}

          {/* Offer Description */}
          {description && (
            <p className="mt-1 text-black text-md font-semibold line-clamp-3">
              {description}
            </p>
          )}
        </div>

        {/* Button */}
        {link && (
          <div className="mt-4">
            <a 
              href={link} 
              className="inline-block border border-orange-600 text-orange-600 font-semibold px-4 py-2 rounded hover:bg-orange-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Offer
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default OfferCard;
