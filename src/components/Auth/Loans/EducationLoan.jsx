import React, { useState } from "react";

const EducationLoan = () => {
  const [form, setForm] = useState({
    studentPhoto: null,
    parentPhoto: null,
    idProof: null
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    const { name, files } = e.target;
    setForm({ ...form, [name]: files[0] });
  };

  const submit = (e) => {
    e.preventDefault();

    alert("Education Loan Submitted ✔");

    console.log("EDUCATION LOAN DATA:", form);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Education Loan Application
      </h1>

      <form onSubmit={submit} className="grid grid-cols-2 gap-3">

        {/* STUDENT NAME */}
        <input name="firstName" placeholder="First Name" className="border p-2" onChange={handleChange} />
        <input name="middleName" placeholder="Middle Name" className="border p-2" onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" className="border p-2" onChange={handleChange} />

        {/* PARENTS */}
        <input name="fatherName" placeholder="Father / Guardian Name" className="border p-2" onChange={handleChange} />
        <input name="motherName" placeholder="Mother Name" className="border p-2" onChange={handleChange} />

        {/* BASIC */}
        <input name="age" placeholder="Age" className="border p-2" onChange={handleChange} />

        <select name="gender" className="border p-2" onChange={handleChange}>
          <option>Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Transgender</option>
        </select>

        <select name="maritalStatus" className="border p-2" onChange={handleChange}>
          <option>Marital Status</option>
          <option>Single</option>
          <option>Married</option>
        </select>

        {/* CONTACT */}
        <input name="phone" placeholder="Phone" className="border p-2" onChange={handleChange} />
        <input name="email" placeholder="Email" className="border p-2" onChange={handleChange} />

        {/* ADDRESS */}
        <input name="state" placeholder="State" className="border p-2" onChange={handleChange} />
        <input name="district" placeholder="District" className="border p-2" onChange={handleChange} />
        <input name="address" placeholder="Full Address" className="border p-2 col-span-2" onChange={handleChange} />

        {/* ID PROOFS */}
        <input name="aadhaar" placeholder="Aadhaar Number" className="border p-2" onChange={handleChange} />
        <input name="pan" placeholder="PAN Number" className="border p-2" onChange={handleChange} />

        {/* 📌 UPLOADS (IMPORTANT PART) */}

        {/* STUDENT PHOTO */}
        <div>
          <label>Student Passport Photo (with signature)</label>
          <input
            type="file"
            name="studentPhoto"
            accept="image/*"
            className="border p-2 w-full"
            onChange={handleFile}
          />
        </div>

        {/* PARENT PHOTO */}
        <div>
          <label>Parent / Guardian Photo (with signature)</label>
          <input
            type="file"
            name="parentPhoto"
            accept="image/*"
            className="border p-2 w-full"
            onChange={handleFile}
          />
        </div>

        {/* ID PROOF */}
        <div className="col-span-2">
          <label>ID Proof (Aadhaar / Driving License / PDF)</label>
          <input
            type="file"
            name="idProof"
            className="border p-2 w-full"
            onChange={handleFile}
          />
        </div>

        {/* SUBMIT */}
        <button className="bg-purple-600 text-white p-2 col-span-2">
          Submit Education Loan
        </button>

      </form>
    </div>
  );
};

export default EducationLoan;