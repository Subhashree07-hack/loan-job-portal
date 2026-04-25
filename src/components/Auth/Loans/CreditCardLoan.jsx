import React, { useState } from "react";

const CreditCardLoan = () => {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    income: "",
    employment: "",
    aadhaar: "",
    pan: "",
    state: "",
    district: "",
    address: "",
    file: null
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setForm({ ...form, file: e.target.files[0] });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const submit = (e) => {
    e.preventDefault();
    alert("Credit Card Loan Submitted ✔");
    console.log(form);
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-gray-50 p-4">

      <div className="w-full max-w-xl bg-white shadow-lg rounded-lg p-6 mt-4">

        {/* 🔥 STEP INDICATOR */}
        <div className="mb-4 text-center font-semibold">
          Step {step} / 3
        </div>

        <form onSubmit={submit} className="space-y-3">

          {/* ================= STEP 1 ================= */}
          {step === 1 && (
            <>
              <h2 className="text-lg font-bold">Personal Details</h2>

              <input name="firstName" placeholder="First Name" className="border p-2 w-full" onChange={handleChange} />
              <input name="lastName" placeholder="Last Name" className="border p-2 w-full" onChange={handleChange} />

              <input name="phone" placeholder="Phone" className="border p-2 w-full" onChange={handleChange} />
              <input name="email" placeholder="Email" className="border p-2 w-full" onChange={handleChange} />

              <button type="button" onClick={nextStep} className="bg-blue-600 text-white p-2 w-full">
                Next
              </button>
            </>
          )}

          {/* ================= STEP 2 ================= */}
          {step === 2 && (
            <>
              <h2 className="text-lg font-bold">Financial Details</h2>

              <input name="income" placeholder="Monthly Income" className="border p-2 w-full" onChange={handleChange} />
              <input name="employment" placeholder="Employment Type" className="border p-2 w-full" onChange={handleChange} />

              <input name="aadhaar" placeholder="Aadhaar Number" className="border p-2 w-full" onChange={handleChange} />
              <input name="pan" placeholder="PAN Number" className="border p-2 w-full" onChange={handleChange} />

              <div className="flex gap-2">
                <button type="button" onClick={prevStep} className="bg-gray-400 text-white p-2 w-full">
                  Back
                </button>
                <button type="button" onClick={nextStep} className="bg-blue-600 text-white p-2 w-full">
                  Next
                </button>
              </div>
            </>
          )}

          {/* ================= STEP 3 ================= */}
          {step === 3 && (
            <>
              <h2 className="text-lg font-bold">Address & Upload</h2>

              <input name="state" placeholder="State" className="border p-2 w-full" onChange={handleChange} />
              <input name="district" placeholder="District" className="border p-2 w-full" onChange={handleChange} />

              <input name="address" placeholder="Full Address" className="border p-2 w-full" onChange={handleChange} />

              <input type="file" className="border p-2 w-full" onChange={handleFile} />

              <div className="flex gap-2">
                <button type="button" onClick={prevStep} className="bg-gray-400 text-white p-2 w-full">
                  Back
                </button>

                <button type="submit" className="bg-green-600 text-white p-2 w-full">
                  Submit
                </button>
              </div>
            </>
          )}

        </form>
      </div>
    </div>
  );
};

export default CreditCardLoan;