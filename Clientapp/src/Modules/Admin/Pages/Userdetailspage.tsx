import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useNavigate, useParams } from 'react-router-dom'; // Import useParams to get the ID from the URL
import adminAxios from '../Utils/axios';
import userAxios from '../../User/Utils/axios';

const UserDetailsPage = () => {
  const { id } = useParams(); // Get the user ID from the URL
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch user details
  const fetchUserDetails = async () => {
    try {
      const response = await adminAxios.get('/userdatabyid?id=' + id); // Replace with your actual API endpoint
      setUser(response.data.userdata); // Assuming userdata contains the user data including verification status
      setLoading(false);
    } catch (err) {
      console.error("Error fetching user details:", err);
      setError("Failed to load user details.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [id]); // Fetch details whenever the ID changes

  const handleVerification =async () => {
    try {
      const response = await adminAxios.post('/user-verification', {
          id: user._id
      });
      if (response.data.status) {
          console.log('Account verified successfully');
    
          fetchUserDetails();
      }
  } catch (err) {
      console.error("Error deleting account:", err);
  }
  };

  const handleDeleteUser =async () => {
    const confirmation = window.confirm("Are you sure you want to delete your account? This action cannot be undone.");
        if (!confirmation) return;

        try {
            const response = await userAxios.post('/delete-account', {
                id: user._id
            });
            if (response.data.status) {
                console.log('Account deleted successfully');
          
                navigate('/admin/users'); // Log out after account deletion
            }
        } catch (err) {
            console.error("Error deleting account:", err);
        }
  };

  const handleSendWarning =async () => {
    try {
      const response = await adminAxios.post('/warning-notification', {
          id: user._id
      });
      if (response.data.status) {
          console.log('Account verified successfully');
    
          fetchUserDetails();
      }
  } catch (err) {
      console.error("Error deleting account:", err);
  }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <Header />
      <div className="p-8 max-w-7xl mx-auto text-center font-sans">
        <div className="relative bg-white shadow-md rounded-lg overflow-hidden">
          {/* Banner Image */}
          <div className="h-40 bg-cover bg-center" style={{ backgroundImage: 'url(https://via.placeholder.com/600x200)' }}>
            {/* Profile Image positioned over the banner */}
            <div className="absolute top-24 left-1/2 transform -translate-x-1/2">
              <img
                src={user?.image || 'https://randomuser.me/api/portraits/men/32.jpg'} // Use user image if available
                alt="User Profile"
                className="rounded-full w-32 h-32 object-cover border-4 border-white shadow-lg"
              />
            </div>
          </div>

          {/* Card Content */}
          <div className="pt-20 pb-8 px-6">
            <h2 className="text-2xl font-semibold mt-2">{user?.name || 'User Name'}</h2> {/* Display user's name */}
            <p className="text-gray-600 mt-1">{user?.email || 'email@example.com'}</p> {/* Display user's email */}

            <div className="mt-6">
              <p className="text-lg">Status: {user?.verified === 'true' ? 'Verified' : user?.verified === 'processing' ? 'Verification in Progress' : 'Not Verified'}</p>
              {user?.verified === 'false' && (
                <div className="mt-2 text-red-500">
                  <p>Please complete verification by providing your company details.</p>
                </div>
              )}
            </div>

            {/* Company Details and Verification */}
            {user?.verified === 'processing' || user?.verified === 'true' ? (
              <div className="mt-6 bg-gray-100 p-4 rounded-md">
                <h3 className="text-xl font-semibold mb-2">Company Details:</h3>
                <p><strong>Company Name:</strong> {user?.companyName || 'Not Provided'}</p>
                <p><strong>Company Email:</strong> {user?.companyEmail || 'Not Provided'}</p>
                <h3 className="text-xl font-semibold mt-4">Uploaded Documents:</h3>
                {user?.companyDocuments && user.companyDocuments.length > 0 ? (
                  <div className="mt-4 flex flex-col space-y-2 justify-center items-center">
                    {user.companyDocuments.map((documentUrl, index) => (
                      <img
                        key={index}
                        src={documentUrl}
                        alt={`Document ${index + 1}`}
                        className="rounded shadow-lg w-96 h-40 m-5 mb-5"
                      />
                    ))}
                  </div>
                ) : (
                  <p>No documents uploaded yet.</p>
                )}
              </div>
            ) : null}

            <div className="mt-6 bg-gray-100 p-4 rounded-md">
              <h3 className="text-xl font-semibold mb-2">User Preferences:</h3>
              <p><strong>Email Notifications:</strong> {user?.emailNotification ? 'Enabled' : 'Disabled'}</p>
              <p><strong>Push Notifications:</strong> {user?.pushNotification ? 'Enabled' : 'Disabled'}</p>
            </div>

            <div className="mt-8">
              {user?.verified === 'processing' && (
                <button
                  onClick={handleVerification}
                  className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition duration-300 mr-4"
                >
                  Verify Account
                </button>
              )}
              {user?.verified === 'false' && (

                <button
                  onClick={handleSendWarning}
                  className="bg-yellow-500 text-white px-6 py-2 rounded-md hover:bg-yellow-600 transition duration-300 mr-4"
                >
                  Send Warning
                </button>

              )}

              <button
                onClick={handleDeleteUser}
                className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition duration-300"
              >
                Delete User
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UserDetailsPage;
