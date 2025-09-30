import React, { useEffect, useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import adminAxios from '../Utils/axios'; // Assuming you have your axios instance set up

const DeletedAccountsPage = () => {
  const [deletedUsers, setDeletedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch deleted user accounts
  const fetchDeletedUsers = async () => {
    try {
      const response = await adminAxios.get('/deleted-userdata'); // Replace with your actual API endpoint
      setDeletedUsers(response.data.userdata); // Assuming response.data.deletedUsers contains the array of users
      setLoading(false);
    } catch (err) {
      console.error('Error fetching deleted users:', err);
      setError('Failed to load deleted users.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeletedUsers(); // Fetch deleted users when the component mounts
  }, []);

  return (
    <>
      <Header />
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow p-4">
          <div className="overflow-x-auto">
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p>{error}</p>
            ) : deletedUsers.length === 0 ? (
              <p className=' flex justify-center items-center mt-80'>No user data found.</p>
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
                  {deletedUsers.map((user) => (
                    <tr key={user._id} className="border-t">
                      <td className="py-2 px-4">
                        <img
                          src={user.image || 'https://via.placeholder.com/40'}
                          alt={user.name}
                          className="rounded-full w-10 h-10"
                        />
                      </td>
                      <td className="py-2 px-4">{user.name}</td>
                      <td className="py-2 px-4">{user.email}</td>
                      <td className="py-2 px-4 flex space-x-2">
                        <button className="text-blue-500 hover:text-orange-600">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default DeletedAccountsPage;
