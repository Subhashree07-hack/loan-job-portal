import React from "react";

const PreviousYearQuestions = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">

      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Previous Year Question Papers
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* TNPSC OFFICIAL */}
        <a
          href="https://tnpsc.gov.in/english/previous-questions.html"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-green-600">
            TNPSC Official Papers
          </h2>
          <p className="text-gray-500 mt-2">
            Direct Government Question Papers (PDF)
          </p>
        </a>

        {/* TNPSC PDF DOWNLOAD */}
        <a
          href="https://testbook.com/tnpsc/previous-year-papers"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-indigo-600">
            TNPSC PDF Download
          </h2>
          <p className="text-gray-500 mt-2">
            Download TNPSC papers with answers
          </p>
        </a>

        {/* UPSC GOOGLE SEARCH */}
        <a
          href="https://www.google.com/search?q=UPSC+previous+year+question+papers+pdf"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-blue-600">
            UPSC Papers (Google)
          </h2>
          <p className="text-gray-500 mt-2">
            Search all UPSC previous papers PDF
          </p>
        </a>

        {/* DRISHTI IAS */}
        <a
          href="https://www.drishtiias.com/prelims-question-paper"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-purple-600">
            Drishti IAS Papers
          </h2>
          <p className="text-gray-500 mt-2">
            UPSC papers with explanations
          </p>
        </a>

        {/* TESTBOOK UPSC */}
        <a
          href="https://testbook.com/upsc-ias/previous-year-papers"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-red-600">
            UPSC PDF Download
          </h2>
          <p className="text-gray-500 mt-2">
            Free UPSC previous papers with answers
          </p>
        </a>

        {/* PW (Physics Wallah) */}
        <a
          href="https://www.pw.live"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-yellow-600">
            PW Learning Platform
          </h2>
          <p className="text-gray-500 mt-2">
            Search UPSC PYQ & study materials
          </p>
        </a>

        {/* CIVIL SERVICE SEARCH */}
        <a
          href="https://www.google.com/search?q=civil+service+aspirants+previous+year+questions"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-gray-800">
            Civil Service Resources
          </h2>
          <p className="text-gray-500 mt-2">
            Blogs & solved question papers
          </p>
        </a>

        {/* GENERAL SEARCH */}
        <a
          href="https://www.google.com/search?q=tnpsc+upsc+previous+year+question+papers+pdf+download"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-pink-600">
            All Papers (Search)
          </h2>
          <p className="text-gray-500 mt-2">
            Find all exam papers in one place
          </p>
        </a>

      </div>
    </div>
  );
};

export default PreviousYearQuestions;