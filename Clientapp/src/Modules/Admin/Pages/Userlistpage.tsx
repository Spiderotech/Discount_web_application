import React, { useEffect, useState } from 'react';
import adminAxios from '../Utils/axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { useNavigate } from 'react-router-dom'; 

const Userlistpage = () => {
  // State to store user data
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); // State to show loading state
  const [error, setError] = useState(null); // State for error handling
  const navigate = useNavigate();

  // Function to fetch user data
  const fetchUsers = async () => {
    try {
      const response = await adminAxios.get('/alluserdata'); // Replace with your actual API endpoint
      setUsers(response.data.userdata); // Set the fetched user data in state
      setLoading(false); // Set loading to false once data is fetched
    } catch (err) {
      console.error("Error fetching user data:", err);
      setError("Failed to load user data.");
      setLoading(false); // Set loading to false in case of error
    }
  };

  // Fetch user data on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const handleViewClick = (userId) => {
    navigate(`/admin/users-details/${userId}`); // Ensure this matches your route in AdminRoutes
  };
  


  return (
    <>
      <Header />
      <div className="min-h-screen flex flex-col">
        {/* Main content */}
        <main className="flex-grow p-4">
          <div className="overflow-x-auto">
            {loading ? (
              <p>Loading...</p> // Show loading state
            ) : error ? (
              <p className="text-red-500">{error}</p> // Show error message
            ) : (
              <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                <thead>
                  <tr>
                    <th className="py-2 px-4 text-left">Image</th>
                    <th className="py-2 px-4 text-left">Name</th>
                    <th className="py-2 px-4 text-left">Email</th>
                    <th className="py-2 px-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} className="border-t">
                      <td className="py-2 px-4">
                        <img
                          src={user.image || "https://via.placeholder.com/40"} // Use user image or fallback
                          alt="User"
                          className="rounded-full w-10 h-10"
                        />
                      </td>
                      <td className="py-2 px-4">{user.name}</td>
                      <td className="py-2 px-4">{user.email}</td>
                      <td className="py-2 px-4 flex space-x-2">
                        <button className="text-blue-500 hover:text-orange-600"onClick={() => handleViewClick(user._id)} >View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Userlistpage;
