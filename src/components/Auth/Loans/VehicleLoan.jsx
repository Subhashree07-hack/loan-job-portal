import React, { useState } from "react";

const VehicleLoan = () => {
  const [form, setForm] = useState({ file: null });

  const submit = (e) => {
    e.preventDefault();
    alert("Vehicle Loan Submitted ✔");
  };

  return (
    <div className="p-6">
      <h1>Vehicle Loan Application</h1>

      <form onSubmit={submit} className="grid grid-cols-2 gap-3">

        <input name="name" placeholder="Full Name" className="border p-2" />
        <input name="phone" placeholder="Phone" className="border p-2" />

        <input name="income" placeholder="Annual Income" className="border p-2" />
        <input name="license" placeholder="Driving License No" className="border p-2" />

        <input name="state" placeholder="State" className="border p-2" />
        <input name="district" placeholder="District" className="border p-2" />

        <input type="file" className="border p-2 col-span-2" />

        <button className="bg-red-600 text-white p-2 col-span-2">
          Submit Vehicle Loan
        </button>

      </form>
    </div>
  );
};

export default VehicleLoan;