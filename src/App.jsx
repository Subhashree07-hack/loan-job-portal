import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import LoadingSpinner from "./components/common/LoadingSpinner";

/* ================= AUTH ================= */
const Login = lazy(() => import("./components/Auth/Login"));
const Register = lazy(() => import("./components/Auth/Register"));

/* ================= DASHBOARD ================= */
const Dashboard = lazy(() => import("./components/Dashboard"));

/* ================= LOANS ================= */
const LoanDashboard = lazy(() =>
  import("./components/Auth/Loans/LoanDashboard")
);
const Bankloan = lazy(() =>
  import("./components/Auth/Loans/Bankloan")
);
const CreditCardLoan = lazy(() =>
  import("./components/Auth/Loans/CreditCardLoan")
);
const Homeloan = lazy(() =>
  import("./components/Auth/Loans/Homeloan")
);
const VehicleLoan = lazy(() =>
  import("./components/Auth/Loans/VehicleLoan")
);
const Goldloan = lazy(() =>
  import("./components/Auth/Loans/Goldloan")
);
const Personalloan = lazy(() =>
  import("./components/Auth/Loans/Personalloan")
);
const EducationLoan = lazy(() =>
  import("./components/Auth/Loans/EducationLoan")
);
const BusinessLoan = lazy(() =>
  import("./components/Auth/Loans/BusinessLoan")
);

/* ================= INSURANCE ================= */
const InsuranceDashboard = lazy(() =>
  import("./components/Auth/Loans/Insurance/InsuranceDashboard")
);
const MedicalInsurance = lazy(() =>
  import("./components/Auth/Loans/Insurance/MedicalInsurance")
);
const DisabilityInsurance = lazy(() =>
  import("./components/Auth/Loans/Insurance/DisabilityInsurance")
);
const SeniorCitizenInsurance = lazy(() =>
  import("./components/Auth/Loans/Insurance/SeniorCitizenInsurance")
);

/* ================= JOBS ================= */
const JobDashboard = lazy(() =>
  import("./components/Auth/Loans/Insurance/Jobs/JobDashboard")
);
const GovernmentJobs = lazy(() =>
  import("./components/Auth/Loans/Insurance/Jobs/GovernmentJobs")
);
const ITJobs = lazy(() =>
  import("./components/Auth/Loans/Insurance/Jobs/ITJobs")
);
const UPSC = lazy(() =>
  import("./components/Auth/Loans/Insurance/Jobs/UPSC")
);
const TNPSC = lazy(() =>
  import("./components/Auth/Loans/Insurance/Jobs/TNPSC")
);
const PreviousYearQuestions = lazy(() =>
  import("./components/Auth/Loans/Insurance/Jobs/PreviousYearQuestions")
);

function App() {
  const { user, loading } = useAuth(); // ✅ FIXED

  // ✅ WAIT UNTIL AUTH LOADS
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <Navbar />

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>

          {/* ================= AUTH ================= */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ================= HOME ================= */}
          <Route
            path="/"
            element={user ? <Dashboard /> : <Navigate to="/login" />}
          />

          {/* ================= LOANS ================= */}
          <Route path="/loans" element={user ? <LoanDashboard /> : <Navigate to="/login" />} />
          <Route path="/loans/bank" element={user ? <Bankloan /> : <Navigate to="/login" />} />
          <Route path="/loans/credit-card" element={user ? <CreditCardLoan /> : <Navigate to="/login" />} />
          <Route path="/loans/home" element={user ? <Homeloan /> : <Navigate to="/login" />} />
          <Route path="/loans/vehicle" element={user ? <VehicleLoan /> : <Navigate to="/login" />} />
          <Route path="/loans/gold" element={user ? <Goldloan /> : <Navigate to="/login" />} />
          <Route path="/loans/personal" element={user ? <Personalloan /> : <Navigate to="/login" />} />
          <Route path="/loans/education" element={user ? <EducationLoan /> : <Navigate to="/login" />} />
          <Route path="/loans/business" element={user ? <BusinessLoan /> : <Navigate to="/login" />} />

          {/* ================= INSURANCE ================= */}
          <Route path="/insurance" element={user ? <InsuranceDashboard /> : <Navigate to="/login" />} />
          <Route path="/insurance/medical" element={user ? <MedicalInsurance /> : <Navigate to="/login" />} />
          <Route path="/insurance/disability" element={user ? <DisabilityInsurance /> : <Navigate to="/login" />} />
          <Route path="/insurance/senior" element={user ? <SeniorCitizenInsurance /> : <Navigate to="/login" />} />

          {/* ================= JOBS ================= */}
          <Route path="/jobs" element={user ? <JobDashboard /> : <Navigate to="/login" />} />
          <Route path="/jobs/government" element={user ? <GovernmentJobs /> : <Navigate to="/login" />} />
          <Route path="/jobs/it" element={user ? <ITJobs /> : <Navigate to="/login" />} />

          {/* ✅ FIXED ROUTES */}
          <Route path="/jobs/upsc-apply" element={user ? <UPSC /> : <Navigate to="/login" />} />
          <Route path="/jobs/tnpsc-apply" element={user ? <TNPSC /> : <Navigate to="/login" />} />
          <Route path="/jobs/previous-year" element={user ? <PreviousYearQuestions /> : <Navigate to="/login" />} />

          {/* ================= FALLBACK ================= */}
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
      </Suspense>
    </>
  );
}

export default App;