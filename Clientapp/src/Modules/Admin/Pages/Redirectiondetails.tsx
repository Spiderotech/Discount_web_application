import React, { useState, useEffect } from 'react';
import Header from '../Components/Header'
import Footer from '../Components/Footer'
const RedirectionDetails = () => {
  // Sample seller data with redirection count
  const [sellers, setSellers] = useState([
    {
      id: 1,
      name: 'Seller 1',
      siteUrl: 'https://seller1.com',
      redirectionCount: 120,
    },
    {
      id: 2,
      name: 'Seller 2',
      siteUrl: 'https://seller2.com',
      redirectionCount: 85,
    },
    {
      id: 3,
      name: 'Seller 3',
      siteUrl: 'https://seller3.com',
      redirectionCount: 200,
    },
  ]);

  // You can fetch data here from an API if needed
  useEffect(() => {
    // Fetch sellers data from backend if needed
  }, []);

  return (
    <>
    <Header/>
    <div className="container max-w-screen-xl h-screen mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Seller Redirection Details</h1>
      <table className="table-auto w-full text-left">
        <thead>
          <tr>
            <th className="px-4 py-2">Seller Name</th>
            <th className="px-4 py-2">Seller Site</th>
            <th className="px-4 py-2">Redirection Count</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sellers.map((seller) => (
            <tr key={seller.id}>
              <td className="px-4 py-2">{seller.name}</td>
              <td className="px-4 py-2">
                <a
                  href={seller.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  {seller.siteUrl}
                </a>
              </td>
              <td className="px-4 py-2">{seller.redirectionCount}</td>
              <td className="px-4 py-2">
                <a
                  href={seller.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
                >
                  Visit Site
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <Footer/>
    </>
    
  );
};

export default RedirectionDetails;
