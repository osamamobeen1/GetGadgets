import React, { useState } from 'react'
import loginIcons from '../assest/signin.gif'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import imageTobase64 from '../helpers/imageTobase64';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
const POLICY = {
  min: 8,
  max: 64,
  upper: /[A-Z]/,
  lower: /[a-z]/,
  digit: /[0-9]/,
  special: /[^A-Za-z0-9]/,     // ← ANY non-alphanumeric (allows _-.,@#% etc.)
};

const checkStrong = (p) =>
  p.length >= POLICY.min &&
  p.length <= POLICY.max &&
  POLICY.upper.test(p) &&
  POLICY.lower.test(p) &&
  POLICY.digit.test(p) &&
  POLICY.special.test(p);

const scorePassword = (p) => {
  let score = 0;
  if (POLICY.lower.test(p)) score++;
  if (POLICY.upper.test(p)) score++;
  if (POLICY.digit.test(p)) score++;
  if (POLICY.special.test(p)) score++;
  if (p.length >= 12) score++; // bonus for length
  return score; // 0–5
};

const strengthLabel = (s) =>
  s >= 5 ? "strong" : s >= 4 ? "good" : s >= 3 ? "medium" : "weak";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [pwdScore, setPwdScore] = useState(0);
  const [data, setData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
    profilePic: "",
  });
  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (name === "password") setPwdScore(scorePassword(value));
  };

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const imagePic = await imageTobase64(file);
    setData((prev) => ({ ...prev, profilePic: imagePic }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!checkStrong(data.password)) {
      toast.error(
        "Password 8–64 chars, uppercase, lowercase, number, ANY special char (no spaces)."
      );
      return;
    }
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    const res = await fetch(SummaryApi.signUP.url, {
      method: SummaryApi.signUP.method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();

    if (result.success) {
      toast.success(result.message);
      navigate("/login");
    } else {
      toast.error(result.message || "Sign up failed");
    }
  };

  const label = strengthLabel(pwdScore);

  return (
    <section
      id="signup"
      className="min-h-screen flex items-center justify-center p-4 bg-white"
    >
    <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.1)] p-8">


        {/* Avatar */}
        <div className="w-24 h-24 mx-auto relative overflow-hidden rounded-full border border-gray-300">
            <img
              src={data.profilePic || loginIcons}
              alt="profile"
              className="object-cover w-full h-full"
            />
            <label className="absolute bottom-0 left-0 right-0">
              <div className="text-xs bg-opacity-90 bg-slate-200 pb-3 pt-2 cursor-pointer text-center hover:bg-slate-300 transition">
                Upload Photo
              </div>
                 <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUploadPic}
              />
            </label>
          </div>


        {/* Form */}
        <form className="pt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="font-semibold">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              name="name"
              value={data.name}
              onChange={handleOnChange}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              name="email"
              value={data.email}
              onChange={handleOnChange}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="font-semibold">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                name="password"
                value={data.password}
                onChange={handleOnChange}
                required
                className="mt-1 w-full px-4 py-2 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <span
                className="absolute top-3 right-3 text-gray-500 cursor-pointer"
                onClick={() => setShowPassword((s) => !s)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* Strength meter */}
            {data.password && (
              <div className="mt-2">
                <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      label === "strong"
                        ? "bg-green-600 w-full"
                        : label === "good"
                        ? "bg-emerald-500 w-4/5"
                        : label === "medium"
                        ? "bg-yellow-500 w-3/5"
                        : "bg-red-500 w-2/5"
                    }`}
                  />
                </div>
                

                {/* Live checklist */}
                <ul className="mt-1 text-xs space-y-1 text-gray-600">
                  <li className={data.password.length >= POLICY.min ? "text-green-600" : ""}>
                    • At least 8 characters
                  </li>
                  <li className={POLICY.upper.test(data.password) ? "text-green-600" : ""}>
                    • Contains uppercase letter
                  </li>
                  <li className={POLICY.lower.test(data.password) ? "text-green-600" : ""}>
                    • Contains lowercase letter
                  </li>
                  <li className={POLICY.digit.test(data.password) ? "text-green-600" : ""}>
                    • Contains number
                  </li>
                  <li className={POLICY.special.test(data.password) ? "text-green-600" : ""}>
                    • Contains special char (any symbol)
                  </li>
            
                </ul>
              </div>
            )}
          </div>

          {/* Confirm */}
          <div>
            <label className="font-semibold">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                name="confirmPassword"
                value={data.confirmPassword}
                onChange={handleOnChange}
                required
                className="mt-1 w-full px-4 py-2 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
              <span
                className="absolute top-3 right-3 text-gray-500 cursor-pointer"
                onClick={() => setShowConfirmPassword((s) => !s)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {data.confirmPassword && data.password !== data.confirmPassword && (
              <p className="text-xs mt-1 text-red-600">Passwords do not match</p>
            )}
          </div>

          <button
  type="submit"
  className='w-full bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full hover:scale-105 transition mt-4 disabled:opacity-50 disabled:cursor-not-allowed'
>
  Sign Up
</button>

        </form>

        <p className="mt-5 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-rose-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};


export default SignUp