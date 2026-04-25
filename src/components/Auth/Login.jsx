import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// ICONS
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaApple } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const { user, login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔹 AUTO REDIRECT IF ALREADY LOGGED IN
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  // 🔹 LOGIN
  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Enter email & password");
      return;
    }

    login({ email });
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="card w-full max-w-md animate-fadeIn">

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Login to Your Account
        </h2>

        {/* FORM */}
        <form onSubmit={handleLogin}>

          <label className="label">Email</label>
          <input
            type="email"
            className="input-field"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="label mt-4">Password</label>
          <input
            type="password"
            className="input-field"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* FORGOT PASSWORD */}
          <div className="text-right mt-2">
            <button
              type="button"
              className="text-sm text-blue-600 hover:underline"
              onClick={() => alert("Forgot Password flow later")}
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="btn-primary w-full mt-4">
            Login
          </button>

        </form>

        {/* DIVIDER */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-[1px] bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 h-[1px] bg-gray-300"></div>
        </div>

        {/* SOCIAL LOGIN */}
        <div className="space-y-3">

          <button className="btn-secondary w-full flex items-center justify-center gap-2">
            <FcGoogle size={20} />
            Continue with Google
          </button>

          <button className="btn-secondary w-full flex items-center justify-center gap-2">
            <FaGithub size={18} />
            Continue with GitHub
          </button>

          <button className="btn-secondary w-full flex items-center justify-center gap-2">
            <FaApple size={18} />
            Continue with Apple
          </button>

        </div>

      </div>
    </div>
  );
};

export default Login;