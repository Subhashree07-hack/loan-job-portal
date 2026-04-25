import React, { useState } from "react";
import InsuranceLayout from "../../../common/InsuranceLayout";

const MedicalInsurance = () => {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Medical Insurance Submitted");
    console.log(form);
  };

  return (
    <InsuranceLayout title="Medical Insurance Application">

      <form onSubmit={handleSubmit} className="space-y-2">

        <input className="input-field" name="firstName" placeholder="First Name" onChange={handleChange} />
        <input className="input-field" name="lastName" placeholder="Last Name" onChange={handleChange} />

        <input className="input-field" name="dob" placeholder="DOB" />
        <input className="input-field" name="gender" placeholder="Gender" />

        <input className="input-field" name="phone" placeholder="Phone" />
        <input className="input-field" name="email" placeholder="Email" />

        <input className="input-field" name="state" placeholder="State" />
        <input className="input-field" name="district" placeholder="District" />

        <input className="input-field" name="address" placeholder="Address" />

        <label className="label">Upload Medical Report</label>
        <input type="file" className="input-field" />

        <button className="btn-primary w-full">Submit</button>

      </form>

    </InsuranceLayout>
  );
};

export default MedicalInsurance;