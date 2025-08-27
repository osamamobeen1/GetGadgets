import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SummaryApi from "../common";
import loginIcons from "../assest/signin.gif";
import { FaEye, FaEyeSlash } from "react-icons/fa";

// 🔐 Password Policy
const POLICY = {
  min: 8,
  max: 64,
  upper: /[A-Z]/,
  lower: /[a-z]/,
  digit: /[0-9]/,
  special: /[^A-Za-z0-9]/, // allow any special char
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

const ResetPassword = () => {
  const { token } = useParams(); 
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdScore, setPwdScore] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    setPwdScore(scorePassword(val));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!checkStrong(password)) {
      toast.error(
        "Password must be 8–64 chars, uppercase, lowercase, number, and special char."
      );
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(SummaryApi.resetPassword.url, {
        method: SummaryApi.resetPassword.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message || "Password reset successfully!");
        navigate("/login");
      } else {
        toast.error(data.message || "Something went wrong!");
      }
    } catch (err) {
      toast.error("Server error, please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const label = strengthLabel(pwdScore);

  return (   
    <section
      id="reset-password"
      className="min-h-screen flex items-center justify-center p-4 bg-white"
    >
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.1)] p-8">
        <div className="bg-white p-5 w-full max-w-sm mx-auto">
         

          {/* Form */}
          <form className="pt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            {/* New Password */}
            <div>
              <label className="font-semibold">New Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={handlePasswordChange}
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
              {password && (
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

                  {/* Checklist */}
                  <ul className="mt-1 text-xs space-y-1 text-gray-600">
                    <li className={password.length >= POLICY.min ? "text-green-600" : ""}>
                      • At least 8 characters
                    </li>
                    <li className={POLICY.upper.test(password) ? "text-green-600" : ""}>
                      • Contains uppercase letter
                    </li>
                    <li className={POLICY.lower.test(password) ? "text-green-600" : ""}>
                      • Contains lowercase letter
                    </li>
                    <li className={POLICY.digit.test(password) ? "text-green-600" : ""}>
                      • Contains number
                    </li>
                    <li className={POLICY.special.test(password) ? "text-green-600" : ""}>
                      • Contains special character
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="font-semibold">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="mt-1 w-full px-4 py-2 pr-10 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
                <span
                  className="absolute top-3 right-3 text-gray-500 cursor-pointer"
                  onClick={() => setShowConfirm((s) => !s)}
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs mt-1 text-red-600">Passwords do not match</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full hover:scale-105 transition mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>

          <p className="my-5 text-center">
            Go back to{" "}
            <Link
              to={"/login"}
              className="text-red-600 hover:text-red-700 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
