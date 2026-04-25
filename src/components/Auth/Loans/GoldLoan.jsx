import React, { useState } from "react";

const Goldloan = () => {
  const [form, setForm] = useState({ file: null });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) =>
    setForm({ ...form, file: e.target.files[0] });

  const submit = (e) => {
    e.preventDefault();
    alert("Gold Loan Submitted ✔");
  };

  return (
    <div className="p-6">
      <h1>Gold Loan Application</h1>

      <form onSubmit={submit} className="grid grid-cols-2 gap-3">

        {/* COMMON */}
        <input name="name" placeholder="Full Name" onChange={handleChange} className="border p-2" />
        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2" />

        <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2" />
        <input name="kycNo" placeholder="KYC Number" onChange={handleChange} className="border p-2" />

        <input name="state" placeholder="State" onChange={handleChange} className="border p-2" />
        <input name="district" placeholder="District" onChange={handleChange} className="border p-2" />

        <input name="address" placeholder="Address" onChange={handleChange} className="border p-2 col-span-2" />

        {/* GOLD SPECIFIC */}
        <input name="goldWeight" placeholder="Gold Weight (grams)" onChange={handleChange} className="border p-2" />
        <input name="gstNumber" placeholder="GST Number" onChange={handleChange} className="border p-2" />

        {/* FILE */}
        <input type="file" className="border p-2 col-span-2" onChange={handleFile} />

        <button className="bg-yellow-600 text-white p-2 col-span-2">
          Submit Gold Loan
        </button>

      </form>
    </div>
  );
};

export default Goldloan;