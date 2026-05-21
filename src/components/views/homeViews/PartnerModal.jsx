import { useState } from "react";

const PartnerModal = ({ partner, onSave, onClose }) => {
  const [form, setForm] = useState({
    name: partner?.name || "",
    subject: partner?.subject || "",
    level: partner?.level || "Junior",
    location: partner?.location || "",
    availability: partner?.availability || "Morning",
    bio: partner?.bio || "",
    verified: partner?.verified || false,
    tags: partner?.tags ? partner.tags.join(", ") : "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.subject.trim()) {
      alert("Verification Error: Name and Subject are required for neural matching.");
      return;
    }
    onSave({
      ...form,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="glass-panel w-full max-w-xl p-8 md:p-12 rounded-[48px] overflow-hidden relative animate-in zoom-in-95 duration-300">
        <div className="absolute top-0 right-0 p-12 text-6xl opacity-10 pointer-events-none grayscale">
          {partner ? "🛰️" : "🚀"}
        </div>

        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-black text-glow tracking-tighter text-[color:var(--text-main)]">
            {partner ? "Edit" : "Broadcast"} <span className="italic text-[color:var(--accent-purple)]">Signal</span>
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[color:var(--text-muted)] hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >✕</button>
        </div>

        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Full Identity</label>
              <input 
                name="name" 
                value={form.name} 
                onChange={handleChange} 
                placeholder="e.g. Ayesha Malik"
                className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-purple)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Primary Subject</label>
              <input 
                name="subject" 
                value={form.subject} 
                onChange={handleChange} 
                placeholder="e.g. Computer Science"
                className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-purple)] transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Rank</label>
              <select 
                name="level" 
                value={form.level} 
                onChange={handleChange}
                className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] font-bold focus:outline-none cursor-pointer"
              >
                <option>Junior</option>
                <option>Tutor</option>
                <option>Master</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Frequency</label>
              <select 
                name="availability" 
                value={form.availability} 
                onChange={handleChange}
                className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] font-bold focus:outline-none cursor-pointer"
              >
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">University Location</label>
            <input 
              name="location" 
              value={form.location} 
              onChange={handleChange} 
              placeholder="e.g. Lahore Hub"
              className="w-full h-14 px-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-purple)] transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[color:var(--text-muted)] ml-1">Mission Bio</label>
            <textarea 
              name="bio" 
              value={form.bio} 
              onChange={handleChange} 
              rows={2} 
              placeholder="What are we crushing today?"
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-[color:var(--text-main)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-purple)] transition-all resize-none" 
            />
          </div>

          <div className="flex items-center justify-between mt-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  name="verified"
                  checked={form.verified}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`w-12 h-6 rounded-full transition-colors ${form.verified ? 'bg-[color:var(--accent-green)]' : 'bg-white/10'}`}></div>
                <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${form.verified ? 'translate-x-6' : 'translate-x-0'}`}></div>
              </div>
              <span className="text-xs font-black text-[color:var(--text-main)] uppercase tracking-widest">Verify Signal</span>
            </label>

            <div className="flex gap-4">
              <button
                onClick={onClose}
                className="px-6 py-4 rounded-2xl text-[color:var(--text-muted)] font-black text-xs uppercase tracking-widest hover:text-white transition-colors cursor-pointer"
              >
                Abort
              </button>
              <button 
                onClick={handleSubmit} 
                className="px-8 py-4 rounded-2xl bg-[color:var(--accent-purple)] text-black font-black text-xs uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(149,84,255,0.4)] cursor-pointer"
              >
                {partner ? "Update Signal" : "Initiate Broadcast"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerModal;
