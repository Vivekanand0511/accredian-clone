"use client";

import { useState } from "react";

export default function LeadForm() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", company: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="w-full py-20 px-8 bg-blue-600 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Workforce?</h2>
        <p className="text-blue-100 mb-8 text-lg">Leave your details below and our enterprise team will reach out.</p>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto text-left">
          <div className="mb-4">
            <label className="block text-slate-700 font-medium mb-2 text-sm">Full Name</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="mb-4">
            <label className="block text-slate-700 font-medium mb-2 text-sm">Work Email</label>
            <input
              type="email"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="mb-6">
            <label className="block text-slate-700 font-medium mb-2 text-sm">Company Name</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>
          
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-70"
          >
            {status === "loading" ? "Submitting..." : "Request a Demo"}
          </button>

          {status === "success" && <p className="mt-4 text-green-600 font-medium text-center">Success! We will contact you shortly.</p>}
          {status === "error" && <p className="mt-4 text-red-600 font-medium text-center">Something went wrong. Please try again.</p>}
        </form>
      </div>
    </section>
  );
}