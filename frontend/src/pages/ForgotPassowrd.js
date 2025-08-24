import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import SummaryApi from "../common";
import loginIcons from "../assest/signin.gif";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(SummaryApi.forgotPassword.url, {
        method: SummaryApi.forgotPassword.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message || "Password reset link sent to your email!");
      } else {
        toast.error(data.message || "Something went wrong!");
      }
    } catch (err) {
      toast.error("Server error, please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="forgot-password"
      className="min-h-screen flex items-center justify-center p-4 bg-white"
    >
      <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.1)] p-8">
        <div className="bg-white p-5 w-full max-w-sm mx-auto">

          {/* Form */}
          <form
            className="pt-6 flex flex-col gap-4"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="font-semibold">Enter your Email</label>
              <input
                type="email"
                placeholder="Enter registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full hover:scale-105 transition mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>

          <p className="my-5 text-center">
            Remembered your password?{" "}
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

export default ForgotPassword;
