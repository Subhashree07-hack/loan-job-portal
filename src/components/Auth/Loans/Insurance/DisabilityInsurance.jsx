import React, { useState } from "react";
import InsuranceLayout from "../../../common/InsuranceLayout";

const DisabilityInsurance = () => {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <InsuranceLayout title="Disability Insurance">

      <input className="input-field" name="name" placeholder="Full Name" onChange={handleChange} />
      <input className="input-field" name="disabilityType" placeholder="Disability Type" />
      <input className="input-field" name="percentage" placeholder="Disability %" />

      <input type="file" className="input-field" />

      <button className="btn-primary w-full mt-3">Submit</button>

    </InsuranceLayout>
  );
};

export default DisabilityInsurance;