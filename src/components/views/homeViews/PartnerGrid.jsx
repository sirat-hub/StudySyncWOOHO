import PartnerCard from "./PartnerCard";

const PartnerGrid = ({ partners, onEdit, onDelete }) => {
  if (partners.length === 0) {
    return (
      <div className="glass-panel p-20 rounded-[40px] text-center flex flex-col items-center gap-6">
        <div className="text-8xl animate-pulse">🛰️</div>
        <div className="flex flex-col gap-2">
          <h3 className="text-3xl font-black text-[color:var(--text-main)] italic">
            Zero Signals Detected
          </h3>
          <p className="text-[color:var(--text-muted)] text-lg">
            No active students match your frequency. Adjust your neural filters.
          </p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-3 rounded-2xl glass-button text-[color:var(--accent-purple)] font-black transition-all hover:scale-110 cursor-pointer"
        >
          Reset Signal
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {partners.map((partner) => (
        <PartnerCard
          key={partner.id}
          partner={partner}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default PartnerGrid;
