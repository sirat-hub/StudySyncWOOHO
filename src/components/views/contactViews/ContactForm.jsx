import { useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/YOUR_FORM_ID";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Incomplete Transmission: Fill all required fields.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Invalid Frequency: Check your email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject || "General Inquiry",
          message: form.message.trim(),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        const data = await response.json();
        setError(data?.errors?.[0]?.message || "Signal Interrupted. Try again.");
      }
    } catch {
      setError("Neural Network Error. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-panel p-10 rounded-[40px] flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="text-8xl mb-6">🎉</div>
        <h3 className="text-3xl font-black mb-4 text-glow italic text-[color:var(--text-main)]">Signal Received</h3>
        <p className="text-[color:var(--text-muted)] font-medium max-w-xs mb-8">
          Thanks for reaching out. Our team will decrypt your message within 24 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-8 py-3 rounded-2xl bg-[color:var(--accent-blue)] text-black font-black text-xs uppercase tracking-widest transition-all hover:scale-105"
        >
          Send Another Signal
        </button>
      </div>
    );
  }

  return (
    <div className="glass-panel p-10 md:p-12 rounded-[48px] relative overflow-hidden group">
      {/* Background radial glow */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-[color:var(--accent-blue)] opacity-20 pointer-events-none transition-all duration-300 group-focus-within:h-full group-focus-within:opacity-[0.03]"></div>

      <h2 className="text-3xl font-black mb-8 tracking-tighter text-glow text-[color:var(--text-main)] italic">
        Send Signal
      </h2>

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-400/10 border border-red-500/20 text-red-400 text-xs font-black uppercase tracking-widest text-center">
          ⚠️ {error}
        </div>
      )}

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Full Identity</label>
          <input 
            name="name" 
            value={form.name} 
            onChange={handleChange} 
            placeholder="Ayesha Zubair" 
            disabled={loading}
            className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-blue)] transition-all font-medium"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Frequency Address</label>
          <input 
            type="email" 
            name="email" 
            value={form.email} 
            onChange={handleChange} 
            placeholder="ayesha@uol.edu.pk" 
            disabled={loading}
            className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-blue)] transition-all font-medium"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Topic Frequency</label>
          <select 
            name="subject" 
            value={form.subject} 
            onChange={handleChange} 
            disabled={loading}
            className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] font-bold focus:outline-none cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22%239ca3af%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22m19%209-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_1rem_center] bg-[length:1.25rem_1.25rem]"
          >
            <option value="">Select a frequency</option>
            <option>General Inquiry</option>
            <option>Bug Report</option>
            <option>Feature Request</option>
            <option>Partnership</option>
            <option>Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Message Decryption</label>
          <textarea 
            name="message" 
            value={form.message} 
            onChange={handleChange} 
            rows={4}
            placeholder="What's on your frequency?" 
            disabled={loading}
            className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-blue)] transition-all font-medium resize-none"
          />
        </div>
        
        <button 
          onClick={handleSubmit} 
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-[color:var(--accent-blue)] text-black font-black text-xs uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(0,180,216,0.4)] cursor-pointer disabled:opacity-50"
        >
          {loading ? "Decrypting..." : "Transmit Signal"}
        </button>
      </div>
    </div>
  );
};

export default ContactForm;
