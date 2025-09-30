import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import adminAxios from '../../Admin/Utils/axios';
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";


type RootState = {
  user: {
    value: {
      id: string | null;
      name: string | null;
      email: string | null;
      image: string | null;
      verified: string | null;
      access_token: string;

    };
  };
};

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchFocused, setSearchFocused] = useState(false); // To manage suggestions
  const [sellers, setSellers] = useState([]); // To store fetched seller data
  const [filteredSellers, setFilteredSellers] = useState([]); // To store filtered sellers based on search
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // Search query state

  const navigate = useNavigate(); // Hook to handle navigation

  const userdata = useSelector((state: RootState) => state.user.value);
  const isLoggedIn = !!userdata?.id && !!userdata?.access_token;

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await adminAxios.get('allsellerdata'); // Update the API endpoint as per your backend route
        setSellers(response.data.sellerdata.seller); // Assuming response.data contains the seller data
        setFilteredSellers(response.data.sellerdata.seller); // Set filtered sellers initially to all sellers
        setLoading(false);
      } catch (err) {
        console.error("Error fetching sellers:", err);
        setError("Failed to fetch sellers");
        setLoading(false);
      }
    };

    fetchSellers();
  }, []);

  // Function to handle search input change
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase(); // Get the search query
    setSearchQuery(query); // Update search query state

    // Filter sellers based on the search query
    const filtered = sellers.filter(({ seller }) =>
      seller.name.toLowerCase().includes(query) // Check if seller name includes the query
    );

    setFilteredSellers(filtered); // Update the filtered sellers
  };

  // Function to toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  // Handle login button click
  const handleLoginClick = () => {
    navigate('/auth-login'); // Redirect to the login page
  };

  // Handle profile click
  const handleProfileClick = () => {
    navigate('/accounts'); // Redirect to the account page if logged in
  };

  let blurTimeout;
  const handleBlur = () => {
    blurTimeout = setTimeout(() => setSearchFocused(false), 200);
  };

  const handleFocus = () => {
    clearTimeout(blurTimeout); // Clear blur timeout if input regains focus
    setSearchFocused(true); // Show suggestions when focused
  };

  return (
    <header className="bg-white py-4 px-4 md:px-8 shadow-md">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="text-orange-600 text-xl md:text-2xl font-bold">
          Spidero
        </a>

        {/* Navigation links for desktop */}
        <nav className="hidden md:flex justify-center space-x-4 lg:space-x-8 flex-1">
          <a href="seller-learning" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">
            Learning
          </a>
          <a href="seller-entertainment" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">
            Entertainment & Lifestyle
          </a>
          <a href="seller-fashion" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">
            Fashion
          </a>
          <a href="seller-technology" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">
            Technology
          </a>
          <a href="seller-personalcare" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">
            Personal Care
          </a>
          <a href="seller-all" className="text-gray-700 hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">
            All
          </a>
        </nav>

        {/* Mobile: Hamburger menu and login/profile */}
        <div className="flex items-center space-x-4">
          {/* Hamburger menu (visible only on mobile) */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-orange-600 focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>

          {/* Conditionally render Login button or Profile image */}
          {isLoggedIn ? (
            <img
              onClick={handleProfileClick}
              src={userdata?.image || "https://via.placeholder.com/40"} // Show user's image or placeholder
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover cursor-pointer"
            />
          ) : (
            <button
              onClick={handleLoginClick}
              className="bg-orange-600 text-white px-4 py-2 rounded-md shadow-md hover:bg-orange-700 transition-colors duration-300 ease-in-out"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* Search bar */}
      <div className="flex justify-center mt-4 relative">
        <input
          type="text"
          placeholder="Search brands, items or categories"
          value={searchQuery} // Bind input to search query state
          onChange={handleSearchChange} // Call function when input changes
          className="w-full md:w-96 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow duration-300 ease-in-out"
          onFocus={() => setSearchFocused(true)} // Show suggestions when focused
          onBlur={() => setSearchFocused(false)} // Hide suggestions on blur
        />

        {/* Search Suggestions */}
        {isSearchFocused && !loading && (
          <div className="absolute top-full mt-2 w-full md:w-96 bg-white shadow-lg border border-gray-300 rounded-md p-4">
            <p className="font-semibold text-gray-700">Recommended For You</p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {filteredSellers.length > 0 ? (
                filteredSellers.map(({ seller }, index) => (
                  <div
                    key={index}
                    onMouseDown={(event) => {
                      event.preventDefault(); // Prevents onBlur from firing
                      navigate(`/seller-products/${seller._id}`);
                    }}
                    className="cursor-pointer hover:bg-gray-100 p-2 rounded transition-colors"
                  >
                    <img src={seller.logo} alt={seller.name} className="h-12" />
                    <p className="text-sm font-medium">{seller.name}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No sellers found</p>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Mobile navigation links */}
      {isMobileMenuOpen && (
        <nav className="flex flex-col space-y-2 mt-4 text-gray-700 md:hidden">
          <a href="#" className="hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">Learning</a>
          <a href="#" className="hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">Entertainment & Lifestyle</a>
          <a href="#" className="hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">Fashion</a>
          <a href="#" className="hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">Technology</a>
          <a href="#" className="hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">Personal Care</a>
          <a href="#" className="hover:text-orange-600 transition-colors duration-300 ease-in-out font-medium hover:underline">All</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
