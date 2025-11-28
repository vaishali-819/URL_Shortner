import React, { useState } from "react";
import { loginUser } from "../api/user.api";
import {useDispatch, useSelector} from 'react-redux'
// import { login_user } from "../../../backend/src/controller/auth.controller";
import { login } from "../store/slice/authSlice.js";
import { useNavigate } from "@tanstack/react-router";

const LoginForm = ({ state }) => {
  const [email, setEmail] = useState("kajuu16@gmail.com");
  const [password, setPassword] = useState("kaju123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  console.log(auth);

  const handleSubmit = async () => {
    // e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(password, email);
      // console.log(data) 
      dispatch(login(data.user))
      navigate({to:"/dashboard"})
      setLoading(false);
      console.log("Sign in success");
      //   if (onLoginSuccess) {
      //     onLoginSuccess(data);
      //   }
    } catch (err) {
      setLoading(false);
      setError(err.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br  ">
      <div className="bg-white/90 backdrop-blur-sm shadow-xl rounded-2xl px-8 pt-8 pb-10 w-full max-w-md border border-blue-100">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8 tracking-wide">
          Welcome Back Login👋
        </h2>

        {error && (
          <div className="mb-5 p-3 bg-red-100 text-red-700 rounded-md text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-5">
            <label
              className="block text-gray-700 text-sm font-medium mb-2"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              id="email"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-medium mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              id="password"
              type="password"
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            className={`w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 transition-all ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
            type="submit"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          {/* <p className="text-sm text-gray-600">
            Forgot your password?{" "}
            <a href="#" className="text-blue-500 hover:underline font-medium">
              Reset here
            </a>
          </p> */}
          <p className="cursor-pointer text-sm text-gray-600 mt-2">
            Don’t have an account?{" "}
            <span
              onClick={() => state(false)}
              href="#"
              className="text-blue-500 hover: font-medium"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
