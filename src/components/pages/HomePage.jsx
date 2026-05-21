import { useState } from "react";
import HeroSection from "../views/homeViews/HeroSection";
import StatsBar from "../views/homeViews/StatsBar";
import FilterBar from "../views/homeViews/FilterBar";
import PartnerGrid from "../views/homeViews/PartnerGrid";
import PartnerModal from "../views/homeViews/PartnerModal";
import StudyCounter from "../views/homeViews/StudyCounter";
import { studyPartners as initialData } from "../../database/data";

const HomePage = () => {
  const [partners, setPartners] = useState(initialData);
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("");
  const [filterLevel, setFilterLevel] = useState("");
  const [filterAvailability, setFilterAvailability] = useState("");
  const [filterVerified, setFilterVerified] = useState(false);
  const [sortBy, setSortBy] = useState("compatibility");
  const [modalOpen, setModalOpen] = useState(false);
  const [editPartner, setEditPartner] = useState(null);

  // ── Filter & Sort ──
  const filtered = partners
    .filter((p) => {
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const matchSubject = !filterSubject || p.subject === filterSubject;
      const matchLevel = !filterLevel || p.level === filterLevel;
      const matchAvail =
        !filterAvailability || p.availability === filterAvailability;
      const matchVerified = !filterVerified || p.verified;
      return (
        matchSearch && matchSubject && matchLevel && matchAvail && matchVerified
      );
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "streak") return b.streak - a.streak;
      if (sortBy === "credits") return b.credits - a.credits;
      if (sortBy === "sessions") return b.sessionsCompleted - a.sessionsCompleted;
      if (sortBy === "date") return new Date(b.joinedDate) - new Date(a.joinedDate);
      return b.compatibility - a.compatibility;
    });

  // ── CRUD Handlers ──
  const handleSave = (formData) => {
    if (editPartner) {
      setPartners((prev) =>
        prev.map((p) => (p.id === editPartner.id ? { ...p, ...formData } : p))
      );
    } else {
      const newPartner = {
        ...formData,
        id: Date.now(),
        rating: 4.5,
        credits: 10,
        streak: 1,
        sessionsCompleted: 0,
        compatibility: Math.floor(Math.random() * 20) + 75,
        joinedDate: new Date().toISOString().split("T")[0],
        tags: formData.tags
          ? formData.tags.split(",").map((t) => t.trim())
          : [],
        verified: true,
      };
      setPartners((prev) => [newPartner, ...prev]);
    }
    setModalOpen(false);
    setEditPartner(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Remove this study partner?")) {
      setPartners((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleEdit = (partner) => {
    setEditPartner(partner);
    setModalOpen(true);
  };

  const openAddModal = () => {
    setEditPartner(null);
    setModalOpen(true);
  };

  return (
    <div className="flex flex-col gap-0 pb-32">
      <HeroSection onAdd={openAddModal} />
      
      <div className="max-w-7xl mx-auto w-full px-8 flex flex-col gap-32">
        <StudyCounter />
        
        <StatsBar partners={partners} />
        
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h2 className="text-4xl font-black text-glow tracking-tight text-[color:var(--text-main)]">
              Find Your <span className="italic text-[color:var(--accent-purple)]">Perfect</span> Match
            </h2>
            <p className="text-[color:var(--text-muted)] text-lg">
              Filtering through {partners.length} verified students in your university orbit.
            </p>
          </div>

          <FilterBar
            search={search}
            setSearch={setSearch}
            filterSubject={filterSubject}
            setFilterSubject={setFilterSubject}
            filterLevel={filterLevel}
            setFilterLevel={setFilterLevel}
            filterAvailability={filterAvailability}
            setFilterAvailability={setFilterAvailability}
            filterVerified={filterVerified}
            setFilterVerified={setFilterVerified}
            sortBy={sortBy}
            setSortBy={setSortBy}
            filteredCount={filtered.length}
            onAdd={openAddModal}
          />
          
          <PartnerGrid
            partners={filtered}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {modalOpen && (
        <PartnerModal
          partner={editPartner}
          onSave={handleSave}
          onClose={() => {
            setModalOpen(false);
            setEditPartner(null);
          }}
        />
      )}
    </div>
  );
};

export default HomePage;
