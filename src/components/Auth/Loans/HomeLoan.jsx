import React, { useState } from "react";

const Homeloan = () => {
  const [form, setForm] = useState({ file: null });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) =>
    setForm({ ...form, file: e.target.files[0] });

  const submit = (e) => {
    e.preventDefault();
    alert("Home Loan Submitted ✔");
    console.log(form);
  };

  return (
    <div className="p-6">
      <h1>Home Loan Application</h1>

      <form onSubmit={submit} className="grid grid-cols-2 gap-3">

        {/* COMMON */}
        <input name="name" placeholder="Full Name" onChange={handleChange} className="border p-2" />
        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2" />

        <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2" />
        <input name="accountName" placeholder="Account Name" onChange={handleChange} className="border p-2" />

        <input name="state" placeholder="State" onChange={handleChange} className="border p-2" />
        <input name="district" placeholder="District" onChange={handleChange} className="border p-2" />

        <input name="address" placeholder="Full Address" onChange={handleChange} className="border p-2 col-span-2" />

        {/* FINANCIAL */}
        <input name="annualSalary" placeholder="Annual Salary" onChange={handleChange} className="border p-2" />

        {/* ID */}
        <input name="aadhaar" placeholder="Aadhaar No" onChange={handleChange} className="border p-2" />
        <input name="pan" placeholder="PAN No" onChange={handleChange} className="border p-2" />

        {/* PROPERTY PROOF */}
        <div className="col-span-2">
          <label>Upload Property Proof (PDF/Image)</label>
          <input type="file" className="border p-2 w-full" onChange={handleFile} />
        </div>

        <button className="bg-blue-600 text-white p-2 col-span-2">
          Submit Home Loan
        </button>

      </form>
    </div>
  );
};

export default Homeloan;