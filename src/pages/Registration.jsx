import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { programs } from "../data/programs";

// ============================================================
// INTEGRATION NOTE:
// Replace GOOGLE_FORM_URL with your actual Google Form URL.
// The form should capture the same fields as the registration form below.
// After submission, users will be redirected to the Google Form
// (pre-filled if you set up entry IDs) OR you can embed the form directly.
// ============================================================
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";

const batches = ["Morning (6:00 – 8:30 AM)", "Evening (5:30 – 8:00 PM)", "Weekend (Sat & Sun)"];
const genders = ["Male", "Female", "Prefer not to say"];
const modes = ["In-person at Studio", "Online (Live via Zoom)"];

export default function Registration() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", age: "", gender: "", program: "", batch: "", mode: "", health: "", message: ""
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Option 1: Redirect to Google Form
    // window.open(GOOGLE_FORM_URL, "_blank");

    // Option 2: Show success and redirect
    setSubmitted(true);
    setTimeout(() => {
      window.open(GOOGLE_FORM_URL, "_blank");
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-primary" />
          </div>
          <h2 className="font-display text-3xl text-dark mb-3">You're All Set!</h2>
          <p className="text-dark/60 text-sm leading-relaxed mb-6">
            Thank you for registering with Mokshaa Yoga Centre. We're opening our Google Form in a new tab to complete your registration. Our team will confirm your slot within 24 hours.
          </p>
          <p className="text-xs text-dark/40">If the form didn't open, <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline">click here</a>.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <section className="pt-32 pb-16 bg-dark text-white text-center">
        <div className="container-pad">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary text-xs uppercase tracking-widest mb-3">Take the First Step</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl md:text-6xl mb-4">
            Register for a Class
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-white/70 max-w-xl mx-auto text-sm">
            Fill in your details below. We'll confirm your slot within 24 hours via phone or WhatsApp.
          </motion.p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-pad max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-secondary/20"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Full Name *</label>
                <input required value={form.name} onChange={(e) => set("name", e.target.value)} type="text" placeholder="Your full name" className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary" />
              </div>

              {/* Phone + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Phone Number *</label>
                  <input required value={form.phone} onChange={(e) => set("phone", e.target.value)} type="tel" placeholder="+91 XXXXX XXXXX" className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Email Address *</label>
                  <input required value={form.email} onChange={(e) => set("email", e.target.value)} type="email" placeholder="your@email.com" className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary" />
                </div>
              </div>

              {/* Age + Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Age *</label>
                  <input required value={form.age} onChange={(e) => set("age", e.target.value)} type="number" min="4" max="100" placeholder="Your age" className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Gender</label>
                  <select value={form.gender} onChange={(e) => set("gender", e.target.value)} className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary bg-white">
                    <option value="">Select</option>
                    {genders.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </div>
              </div>

              {/* Program */}
              <div>
                <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Program of Interest *</label>
                <select required value={form.program} onChange={(e) => set("program", e.target.value)} className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary bg-white">
                  <option value="">Select a program</option>
                  {programs.map((p) => <option key={p.id}>{p.title}</option>)}
                </select>
              </div>

              {/* Batch */}
              <div>
                <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Preferred Batch *</label>
                <select required value={form.batch} onChange={(e) => set("batch", e.target.value)} className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary bg-white">
                  <option value="">Select a batch</option>
                  {batches.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>

              {/* Mode */}
              <div>
                <label className="text-xs uppercase tracking-wider text-dark/50 block mb-2">Class Mode *</label>
                <div className="flex gap-4">
                  {modes.map((m) => (
                    <label key={m} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="mode" value={m} checked={form.mode === m} onChange={() => set("mode", m)} className="accent-primary" />
                      <span className="text-sm text-dark">{m}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Health */}
              <div>
                <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Health Conditions (if any)</label>
                <input value={form.health} onChange={(e) => set("health", e.target.value)} type="text" placeholder="E.g. back pain, diabetes, hypertension, pregnancy…" className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary" />
              </div>

              {/* Message */}
              <div>
                <label className="text-xs uppercase tracking-wider text-dark/50 block mb-1.5">Message (optional)</label>
                <textarea value={form.message} onChange={(e) => set("message", e.target.value)} rows={3} placeholder="Any questions or special requirements?" className="w-full border border-secondary/40 rounded-lg px-4 py-3 text-sm text-dark focus:outline-none focus:border-primary resize-none" />
              </div>

              <button type="submit" className="w-full py-4 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/80 transition-colors">
                Submit Registration
              </button>

              <p className="text-xs text-center text-dark/40 mt-2">
                Your information is safe and will only be used to confirm your class booking.
              </p>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
