import React from "react";
import InsuranceLayout from "../../../common/InsuranceLayout";

const SeniorCitizenInsurance = () => {
  return (
    <InsuranceLayout title="Senior Citizen Insurance">

      <input className="input-field" placeholder="Full Name" />
      <input className="input-field" placeholder="Age" />
      <input className="input-field" placeholder="Medical History" />

      <button className="btn-primary w-full mt-3">
        Submit
      </button>

    </InsuranceLayout>
  );
};

export default SeniorCitizenInsurance;