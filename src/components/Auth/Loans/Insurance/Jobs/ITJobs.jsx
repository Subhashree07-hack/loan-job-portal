import React from "react";

const ITJobs = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">
        IT Jobs Portal
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* LINKEDIN */}
        <a
          href="https://www.linkedin.com/jobs"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-blue-600">
            LinkedIn Jobs
          </h2>
          <p>Find IT jobs, internships, remote jobs</p>
        </a>

        {/* NAUKRI */}
        <a
          href="https://www.naukri.com/it-jobs"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-green-600">
            Naukri IT Jobs
          </h2>
          <p>Top IT company job listings in India</p>
        </a>

        {/* INDEED */}
        <a
          href="https://in.indeed.com/jobs?q=it+jobs"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-purple-600">
            Indeed Jobs
          </h2>
          <p>Fresh IT job openings daily</p>
        </a>

        {/* GITHUB JOBS (SEARCH) */}
        <a
          href="https://github.com/search?q=jobs+developer&type=repositories"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-gray-800">
            GitHub Job Search
          </h2>
          <p>Developer jobs & open source hiring</p>
        </a>

        {/* GOOGLE SEARCH */}
        <a
          href="https://www.google.com/search?q=it+jobs+in+india+apply+online"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-red-600">
            Google Jobs Search
          </h2>
          <p>All IT jobs in one search</p>
        </a>

        {/* FRESHER JOBS */}
        <a
          href="https://www.freshersworld.com/"
          target="_blank"
          rel="noreferrer"
          className="card hover:scale-105 transition-all"
        >
          <h2 className="text-xl font-bold text-indigo-600">
            FreshersWorld
          </h2>
          <p>Jobs for freshers & students</p>
        </a>

      </div>
    </div>
  );
};

export default ITJobs;