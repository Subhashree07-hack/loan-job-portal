import React from "react";

const LoanLayout = ({ title, children }) => {
  return (
    <div className="min-h-screen pt-14 flex justify-center items-start bg-gray-100 p-4">

      <div className="w-full max-w-xl bg-white shadow-md rounded-xl p-5 mt-4">

        <h1 className="text-lg font-bold text-center mb-4">
          {title}
        </h1>

        {children}

      </div>
    </div>
  );
};

export default LoanLayout;