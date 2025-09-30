import React from 'react';

const VerificationFooter = () => {
  return (
    <footer className="flex justify-center items-center py-4 bg-gray-100">
      <p className="text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
      </p>
    </footer>
  );
};

export default VerificationFooter;
