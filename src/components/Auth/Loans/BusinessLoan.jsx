import React from "react";
import LoanLayout from "../../common/LoanLayout";

const BusinessLoan = () => {
  return (
    <LoanLayout title="Business Loan Application">

      <input className="input" placeholder="First Name" />
      <input className="input" placeholder="Phone Number" />
      <input className="input" placeholder="Email" />

      <input className="input" placeholder="Business Name" />
      <input className="input" placeholder="GST Number" />
      <input className="input" placeholder="Annual Income" />

      <button className="btn">Submit</button>

    </LoanLayout>
  );
};

export default BusinessLoan;