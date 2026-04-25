import React, { useState } from "react";

const GovernmentJobs = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    qualification: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully 🚀");
    console.log(form);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Government Job Application</h2>

      <form onSubmit={handleSubmit} className="space-y-4 card">

        <input name="firstName" placeholder="First Name" className="input-field" onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" className="input-field" onChange={handleChange} />
        <input name="email" placeholder="Email" className="input-field" onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" className="input-field" onChange={handleChange} />
        <input name="qualification" placeholder="Qualification" className="input-field" onChange={handleChange} />

        {/* FILE UPLOAD */}
        <div>
          <label className="label">Upload Marksheet</label>
          <input type="file" className="input-field" />
        </div>

        <div>
          <label className="label">Upload Photo</label>
          <input type="file" className="input-field" />
        </div>

        <button className="btn-primary w-full">
          Submit Application
        </button>

      </form>
    </div>
  );
};

export default GovernmentJobs;