import React from "react";
import { Link } from "react-router-dom";

const JobDashboard = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Jobs Portal
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* UPSC */}
        <Link
          to="/jobs/upsc-apply"
          className="card text-center hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-blue-600">
            UPSC Application
          </h2>
        </Link>

        {/* TNPSC */}
        <Link
          to="/jobs/tnpsc-apply"
          className="card text-center hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-green-600">
            TNPSC Application
          </h2>
        </Link>

        {/* IT JOBS */}
        <Link
          to="/jobs/it"
          className="card text-center hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-purple-600">
            IT Jobs
          </h2>
        </Link>

        {/* GOVERNMENT JOBS */}
        <Link
          to="/jobs/government"
          className="card text-center hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-red-600">
            Government Jobs
          </h2>
        </Link>

        {/* PREVIOUS PAPERS */}
        <Link
          to="/jobs/previous-year"
          className="card text-center hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-indigo-600">
            Previous Year Papers
          </h2>
        </Link>

      </div>
    </div>
  );
};

export default JobDashboard;