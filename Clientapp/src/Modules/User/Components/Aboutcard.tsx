import React from 'react'

const Aboutcard = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-screen-xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Why Choose Our Platform?
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          We’re committed to bringing you the best deals and offers you won’t find anywhere else. 
          Get exclusive perks, discounts, and more.
        </p>

        {/* Three Column Section */}
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
          {/* First Column */}
          <div className="p-6 bg-gray-100 rounded-lg shadow-md">
            <div className="flex justify-center mb-4">
              <img src="/images/icon1.svg" alt="Exclusive Offers" className="h-16" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Exclusive Offers
            </h3>
            <p className="text-gray-600">
              Enjoy deals you can’t get anywhere else, from top brands and services.
            </p>
          </div>

          {/* Second Column */}
          <div className="p-6 bg-gray-100 rounded-lg shadow-md">
            <div className="flex justify-center mb-4">
              <img src="/images/icon2.svg" alt="Multiple Deals" className="h-16" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Hundreds of Deals
            </h3>
            <p className="text-gray-600">
              Discover a wide range of student offers in one place, anytime.
            </p>
          </div>

          {/* Third Column */}
          <div className="p-6 bg-gray-100 rounded-lg shadow-md">
            <div className="flex justify-center mb-4">
              <img src="/images/icon3.svg" alt="Anywhere, Anytime" className="h-16" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Anytime, Anywhere
            </h3>
            <p className="text-gray-600">
              Access discounts 24/7 on our website or mobile app, wherever you are.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Aboutcard
