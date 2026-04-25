import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Dashboard = () => {
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-3xl font-bold mb-8"
      >
        Main Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LOANS */}
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-bold mb-4">Loans</h2>
          <Link className="block mb-2 text-blue-600" to="/loans">
            Go to Loans Dashboard
          </Link>
          <Link to="/loans/bank">Bank Loan</Link><br />
          <Link to="/loans/education">Education Loan</Link><br />
          <Link to="/loans/home">Home Loan</Link>
        </div>

        {/* INSURANCE */}
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-xl font-bold mb-4">Insurance</h2>
          <Link className="block mb-2 text-blue-600" to="/insurance">
            Go to Insurance Dashboard
          </Link>
          <Link to="/insurance/medical">Medical Insurance</Link><br />
          <Link to="/insurance/disability">Disability Insurance</Link><br />
          <Link to="/insurance/senior">Senior Insurance</Link>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;