import React, { useState } from "react";

const Bankloan = () => {
  const [form, setForm] = useState({ file: null });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) =>
    setForm({ ...form, file: e.target.files[0] });

  const submit = (e) => {
    e.preventDefault();
    alert("Bank Loan Submitted ✔");
    console.log(form);
  };

  return (
    <div className="p-6">
      <h1>Bank Loan Application</h1>

      <form onSubmit={submit} className="grid grid-cols-2 gap-3">

        <input name="name" placeholder="Name" onChange={handleChange} className="border p-2" />
        <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-2" />

        <input name="aadhaar" placeholder="Aadhaar" onChange={handleChange} className="border p-2" />
        <input name="pan" placeholder="PAN" onChange={handleChange} className="border p-2" />

        <input name="state" placeholder="State" onChange={handleChange} className="border p-2" />
        <input name="district" placeholder="District" onChange={handleChange} className="border p-2" />

        <input type="file" onChange={handleFile} className="border p-2 col-span-2" />

        <button className="bg-blue-600 text-white p-2 col-span-2">
          Submit
        </button>

      </form>
    </div>
  );
};

export default Bankloan;