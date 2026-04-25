import React from "react";
import { Link } from "react-router-dom";

const InsuranceDashboard = () => {
  return (
    <div className="min-h-screen pt-20 flex justify-center">
      <div className="card w-full max-w-3xl">

        <h1 className="text-2xl font-bold text-center mb-6">
          Insurance Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <Link to="/insurance/medical" className="btn-primary text-center">
            Medical Insurance
          </Link>

          <Link to="/insurance/disability" className="btn-primary text-center">
            Disability Insurance
          </Link>

          <Link to="/insurance/senior" className="btn-primary text-center">
            Senior Citizen Insurance
          </Link>

        </div>

      </div>
    </div>
  );
};

export default InsuranceDashboard;