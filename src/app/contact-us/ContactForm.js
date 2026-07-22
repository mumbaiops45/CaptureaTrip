"use client";
import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  destination: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // FormSubmit AJAX request targeting mumbaiops45@gmail.com
      const response = await fetch(
        "https://formsubmit.co/ajax/mumbaiops45@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New Travel Inquiry from ${form.name}`,
            name: form.name,
            email: form.email,
            phone: form.phone,
            destination: form.destination || "Not specified",
            message: form.message,
          }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
        setErrorMessage("Failed to send message. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please check your network connection.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center border border-dashed border-black/10 bg-black/[0.01] rounded-sm py-16 px-6">
        <CheckCircle2 size={40} className="text-[var(--primary)] mb-4" />
        <h3 className="font-bold text-black text-lg mb-1">Message Sent!</h3>
        <p className="text-sm text-black/50 max-w-sm">
          Thanks for reaching out — our travel team will get back to you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {status === "error" && (
        <div className="flex items-center gap-2 p-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-sm">
          <AlertCircle size={18} className="shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-black/70 mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-black/70 mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-black/70 mb-1.5">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="w-full border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-black/70 mb-1.5">
          Interested Destination (optional)
        </label>
        <input
          type="text"
          name="destination"
          value={form.destination}
          onChange={handleChange}
          placeholder="e.g. Ladakh, Bali, Northern Lights"
          className="w-full border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-black/70 mb-1.5">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your travel plans..."
          className="w-full border border-black/15 px-4 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 bg-[var(--primary)] text-white text-sm font-bold px-6 py-3 hover:brightness-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
        {status !== "submitting" && <Send size={16} />}
      </button>
    </form>
  );
}