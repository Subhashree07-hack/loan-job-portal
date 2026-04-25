import React from "react";

const InsuranceLayout = ({ title, children }) => {
  return (
    <div className="min-h-screen pt-20 flex justify-center bg-blue-50 p-4">

      <div className="card w-full max-w-lg">

        <h2 className="text-xl font-bold text-center mb-4 text-blue-700">
          {title}
        </h2>

        {children}

      </div>

    </div>
  );
};

export default InsuranceLayout;