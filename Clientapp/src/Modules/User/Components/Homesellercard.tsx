import React from 'react';

const Homesellercard = () => {
  const discounts = [
    {
      id: 1,
      image: 'https://images.unidays.world/i/perks/native/twoxone/dd308321-2b09-450f-add8-c3dfe9ae4c82?format=webp&w=867&h=687', 
      discount: 'Up to 30% Off Smartphones',
      company: 'SAMSUNG',
      details: 'Tech & Mobile'
    },
    {
      id: 2,
      image: 'https://images.unidays.world/i/perks/native/twoxone/dd308321-2b09-450f-add8-c3dfe9ae4c82?format=webp&w=867&h=687',
      discount: 'FLAT 30% Off',
      company: 'Smytten',
      details: 'Beauty & Personal Care'
    },
    {
      id: 3,
      image: 'https://images.unidays.world/i/perks/native/twoxone/dd308321-2b09-450f-add8-c3dfe9ae4c82?format=webp&w=867&h=687',
      discount: 'Extra 7% Off Acer Laptops',
      company: 'Acer',
      details: 'Electronics & Gadgets'
    },
    {
        id: 3,
        image: 'https://images.unidays.world/i/perks/native/twoxone/dd308321-2b09-450f-add8-c3dfe9ae4c82?format=webp&w=867&h=687',
        discount: 'Extra 7% Off Acer Laptops',
        company: 'Acer',
        details: 'Electronics & Gadgets'
      },
      {
        id: 3,
        image: 'https://images.unidays.world/i/perks/native/twoxone/dd308321-2b09-450f-add8-c3dfe9ae4c82?format=webp&w=867&h=687',
        discount: 'Extra 7% Off Acer Laptops',
        company: 'Acer',
        details: 'Electronics & Gadgets'
      },
      {
        id: 3,
        image: 'https://images.unidays.world/i/perks/native/twoxone/dd308321-2b09-450f-add8-c3dfe9ae4c82?format=webp&w=867&h=687',
        discount: 'Extra 7% Off Acer Laptops',
        company: 'Acer',
        details: 'Electronics & Gadgets'
      },
    // Add more discount data as needed
  ];

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold">Most Popular  Discounts sellers</h2>
      <p className="text-gray-600">Don't miss these trending  deals</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {discounts.map((discount) => (
          <div key={discount.id} className="p-4 bg-white rounded-lg shadow-md flex flex-col items-center">
            <img src={discount.image} alt={discount.company} className="h-64 w-full object-cover rounded-t-lg" />
            <div className="text-center mt-4">
              <h3 className="text-lg font-semibold">{discount.company}</h3>
              <p className="mt-2 text-xl font-bold">{discount.discount}</p>
              <p className="text-sm text-gray-500 mt-1">{discount.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Homesellercard;
