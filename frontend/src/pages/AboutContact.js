import React, { useState } from "react";
const Stat = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center bg-white shadow-md rounded-xl p-4 w-32">
      <h3 className="text-2xl font-bold text-indigo-600">{value}</h3>
      <p className="text-gray-600 text-sm">{label}</p>
    </div>
  );
};

export default function AboutContact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, ok: false, error: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Please enter a valid email";
    if (!form.message.trim() || form.message.trim().length < 10)
      return "Message should be at least 10 characters";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) return setStatus({ loading: false, ok: false, error: v });

    setStatus({ loading: true, ok: false, error: "" });
    try {
      // Example only (replace with your backend API)
      await new Promise((res) => setTimeout(res, 1000));
      setStatus({ loading: false, ok: true, error: "" });
      setForm({ name: "", email: "", subject: "", phone: "", message: "" });
    } catch (err) {
      setStatus({
        loading: false,
        ok: false,
        error: err.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-800">
      {/* About Section */}
      <section className="relative overflow-hidden py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            {/* Left */}
            <div>
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
                About Us
              </span>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
               Team Get Gadgets
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                We’re a passionate team dedicated to building seamless web and mobile experiences.
                 Our mission is simple:
                  deliver fast, 
                  craft with care,
                   and treat every client like a long-term partner.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4 text-center md:text-left">
                <Stat label="TRUST" value="100%+" />
                <Stat label="CARE" value="100+" />
                <Stat label="Uptime" value="99.9%" />
              </div>
            </div>
            {/* Right */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-slate-200">
                <img
                  className="max-w-xs rounded-xl mx-auto "
                  src="/header-pic.png"
                  alt="Team collaborating"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
         
    </div>
  );
}
