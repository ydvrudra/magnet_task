import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/authContext";
import { showToastError } from "../../utils/showToastError";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await axios.post(
        'http://localhost:9000/api/users/login',
        { email, password }
      );

      if (response.data.success) {
        login(response.data.user, response.data.token);
        localStorage.setItem("token", response.data.token);
        
         navigate("/dashboard");
        toast.success("Login successful!");
      }
    } catch (error) {
      showToastError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative bg-white px-4">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-teal-600 z-0" />

      <div className="z-10 w-full max-w-sm">
        <h1 className="text-3xl sm:text-4xl text-center mb-8">
          <span className="font-great text-blue-100">Task</span>{" "}
          <span className="font-great text-white">Management</span>{" "}
          <span className="font-great text-green-200">System</span>
        </h1>

        {/* Login Box */}
        <div className="bg-white p-6 sm:p-8 rounded shadow-md">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Sign In</h2>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <label className="block text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              placeholder="Enter your email"
              className={`w-full mb-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 focus:ring-teal-500"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mb-3">{errors.email}</p>
            )}

            {/* Password */}
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: "" });
              }}
              placeholder="Enter your password"
              className={`w-full mb-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 ${
                errors.password
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 focus:ring-teal-500"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mb-3">{errors.password}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full ${
                loading ? "bg-blue-400 cursor-not-allowed" : "bg-teal-600 hover:bg-teal-700"
              } text-white py-2 rounded mt-2 transition`}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-4 text-center">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="text-teal-600 hover:underline font-medium"
            >
              Create Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;