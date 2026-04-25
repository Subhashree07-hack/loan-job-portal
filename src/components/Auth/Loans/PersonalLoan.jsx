import React, { useState } from "react";

const Personalloan = () => {
  const submit = (e) => {
    e.preventDefault();
    alert("Personal Loan Submitted ✔");
  };

  return (
    <div className="p-6">
      <h1>Personal Loan Application</h1>

      <form onSubmit={submit} className="grid grid-cols-2 gap-3">

        <input placeholder="Name" className="border p-2" />
        <input placeholder="Age" className="border p-2" />

        <input placeholder="Phone" className="border p-2" />
        <input placeholder="Income" className="border p-2" />

        <input type="file" className="border p-2 col-span-2" />

        <button className="bg-blue-600 text-white p-2 col-span-2">
          Submit
        </button>

      </form>
    </div>
  );
};

export default Personalloan;