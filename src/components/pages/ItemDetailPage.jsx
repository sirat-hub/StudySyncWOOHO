import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { ArrowLeft, Calendar, Tag, Info, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ItemDetailPage() {
  const { id } = useParams();
  const { currentUser, userProfile } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, 'assignment_items', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No such document!");
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 pt-32">
        <div className="w-12 h-12 border-4 border-[color:var(--accent-blue)] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="w-full max-w-2xl mx-auto pt-32 text-center">
        <div className="glass-panel p-10 rounded-3xl space-y-4">
          <h2 className="text-3xl font-bold text-white">Item Not Found</h2>
          <p className="text-[color:var(--text-muted)]">The item you are looking for does not exist.</p>
          <Link to="/items" className="inline-block mt-4 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
            Back to Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8 animate-fade-in pt-10">
      <div className="flex items-center gap-4">
        <Link to="/items" className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2">Item Details</h1>
          <p className="text-[color:var(--text-muted)]">Viewing single document via dynamic route.</p>
        </div>
      </div>

      <div className="glass-panel p-8 md:p-12 rounded-[2rem] space-y-8 relative overflow-hidden">
        {/* Decorative background element */}
        <div className={`absolute top-0 right-0 w-64 h-64 opacity-10 rounded-full mix-blend-screen filter blur-3xl -translate-y-1/2 translate-x-1/3 ${item.priority === 'High' ? 'bg-red-500' : item.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>

        <div className="space-y-2 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 ${item.priority === 'High' ? 'bg-red-500/20 text-red-400' : item.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
              <Tag size={14} />
              {item.priority || 'Normal'} Priority
            </span>
            {item.createdAt && (
              <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 text-white/60 flex items-center gap-2">
                <Calendar size={14} />
                {item.createdAt.toDate ? item.createdAt.toDate().toLocaleDateString() : 'Recently'}
              </span>
            )}
            {item.createdByName && (
              <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 text-white/60 flex items-center gap-2">
                <User size={14} className="text-[color:var(--accent-purple)]" />
                By: {item.createdByName}
              </span>
            )}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{item.title}</h2>
        </div>

        <div className="pt-6 border-t border-white/10 relative z-10">
          <div className="flex items-center gap-2 text-[color:var(--accent-blue)] mb-4">
            <Info size={20} />
            <h3 className="text-lg font-semibold">Description</h3>
          </div>
          <p className="text-lg text-[color:var(--text-muted)] leading-relaxed whitespace-pre-wrap">
            {item.description}
          </p>
        </div>

        <div className="pt-8 flex gap-4 relative z-10">
          {(userProfile?.role === 'admin' || item.createdBy === currentUser?.uid) && (
            <Link 
              to={`/items/${item.id}/edit`}
              className="flex-1 text-center py-4 rounded-2xl bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] text-[#050508] font-bold hover:scale-[1.01] transition-transform shadow-[0_0_20px_var(--accent-purple)]"
            >
              Edit Item
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
