import React, { useState } from "react";

const UPSCApplication = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    email: "",
    phone: "",
    degree: "",
    marks10: "",
    marks12: "",
    marksDegree: "",
    religion: "",
    state: "",
    district: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("UPSC Application Submitted 🚀");
    console.log(form);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">UPSC Application Form</h1>

      <form onSubmit={handleSubmit} className="card space-y-4">

        {/* PHOTO */}
        <div>
          <label className="label">Passport Size Photo</label>
          <input type="file" className="input-field" />
        </div>

        {/* NAME */}
        <div className="grid md:grid-cols-2 gap-4">
          <input name="firstName" placeholder="First Name" className="input-field" onChange={handleChange} />
          <input name="lastName" placeholder="Last Name" className="input-field" onChange={handleChange} />
        </div>

        {/* DOB + GENDER */}
        <div className="grid md:grid-cols-2 gap-4">
          <input type="date" name="dob" className="input-field" onChange={handleChange} />

          <select name="gender" className="input-field" onChange={handleChange}>
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Transgender</option>
          </select>
        </div>

        {/* CONTACT */}
        <div className="grid md:grid-cols-2 gap-4">
          <input name="email" placeholder="Email" className="input-field" onChange={handleChange} />
          <input name="phone" placeholder="Phone" className="input-field" onChange={handleChange} />
        </div>

        {/* EDUCATION */}
        <div className="grid md:grid-cols-3 gap-4">
          <input name="marks10" placeholder="10th %" className="input-field" onChange={handleChange} />
          <input name="marks12" placeholder="12th %" className="input-field" onChange={handleChange} />
          <input name="marksDegree" placeholder="Degree %" className="input-field" onChange={handleChange} />
        </div>

        {/* DEGREE */}
        <input name="degree" placeholder="Degree (BA/BSc/BTech etc)" className="input-field" onChange={handleChange} />

        {/* RELIGION */}
        <input name="religion" placeholder="Religion" className="input-field" onChange={handleChange} />

        {/* ADDRESS */}
        <div className="grid md:grid-cols-2 gap-4">
          <input name="state" placeholder="State" className="input-field" onChange={handleChange} />
          <input name="district" placeholder="District" className="input-field" onChange={handleChange} />
        </div>

        <button className="btn-primary w-full">
          Submit UPSC Application
        </button>

      </form>
    </div>
  );
};

export default UPSCApplication;