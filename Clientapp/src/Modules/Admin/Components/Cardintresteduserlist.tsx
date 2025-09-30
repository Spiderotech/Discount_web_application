import React, { useEffect, useState } from 'react';
import adminAxios from '../Utils/axios'; // Import your axios instance

const Cardintresteduserlist = () => {
  const [interestedUsers, setInterestedUsers] = useState([]); // State to store interested users
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  // Function to fetch interested users
  const fetchInterestedUsers = async () => {
    try {
      const response = await adminAxios.get('/alluserdata'); // Replace with your actual API endpoint
      setInterestedUsers(response.data.userdata); // Assuming response contains interestedUsers array
      setLoading(false); // Stop loading once data is fetched
    } catch (err) {
      console.error('Error fetching interested users:', err);
      setError('Failed to load interested users.');
      setLoading(false); // Stop loading in case of error
    }
  };

  useEffect(() => {
    fetchInterestedUsers(); // Fetch interested users on component mount
  }, []);

  // Calculate the counts of interested and not interested users
  const interestedCount = interestedUsers.filter(user => user.cardOption).length;
  const notInterestedCount = interestedUsers.length - interestedCount;

  return (
    <div className="overflow-x-auto px-10 mb-20">
      {loading ? (
        <p>Loading...</p> // Show loading state
      ) : error ? (
        <p className="text-red-500">{error}</p> // Show error message
      ) : interestedUsers.length === 0 ? (
        <p>No interested users found.</p> // Show message if no users are found
      ) : (
        <>
          {/* Display interested and not interested user counts */}
          <div className="mb-4">
            <p><strong>Interested Users:</strong> {interestedCount}</p>
            <p><strong>Not Interested Users:</strong> {notInterestedCount}</p>
          </div>

          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead>
              <tr>
                <th className="py-2 px-4 text-left">Image</th>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Email</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {interestedUsers.map((user) => (
                <tr key={user._id} className="border-t">
                  <td className="py-2 px-4">
                    <img
                      src={user.image || 'https://via.placeholder.com/40'}
                      alt="Person Image"
                      className="rounded-full w-10 h-10"
                    />
                  </td>
                  <td className="py-2 px-4">{user.name}</td>
                  <td className="py-2 px-4">{user.email}</td>
                  <td className="py-2 px-4">
                    <span className={`bg-${user.cardOption ? 'green' : 'red'}-100 text-${user.cardOption ? 'green' : 'red'}-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded`}>
                      {user.cardOption ? 'Interested' : 'Not Interested'}
                    </span>
                  </td>
                  <td className="py-2 px-4 flex space-x-2">
                    <button className="text-blue-500 hover:text-orange-600">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default Cardintresteduserlist;
