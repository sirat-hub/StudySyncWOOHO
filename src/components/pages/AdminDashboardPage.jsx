import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Users, ClipboardList, Trash2, Crown, Mail, Calendar, Coins, UserMinus, ShieldAlert } from 'lucide-react';
import { db } from '../../firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { getAllUsers } from '../../database/userDb';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch all users using our userDb helper
      const allUsers = await getAllUsers();
      setUsers(allUsers);

      // Fetch all CRUD items
      const querySnapshot = await getDocs(collection(db, 'assignment_items'));
      const itemsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setItems(itemsList);
    } catch (err) {
      console.error("Error loading admin data:", err);
      setError("Failed to fetch dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteItem = async (itemId) => {
    if (window.confirm("Are you sure you want to delete this item? This action cannot be undone.")) {
      try {
        await deleteDoc(doc(db, 'assignment_items', itemId));
        setItems(items.filter(item => item.id !== itemId));
        setSuccess("Item deleted successfully!");
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        console.error("Error deleting item:", err);
        setError("Failed to delete the item.");
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const adminCount = users.filter(u => u.role === 'admin').length;
  const userCount = users.length - adminCount;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="w-12 h-12 border-4 border-[color:var(--accent-purple)] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 animate-fade-in pt-10">
      
      {/* Header Banner */}
      <div className="relative p-8 md:p-12 rounded-[2.5rem] glass-panel border border-white/10 overflow-hidden bg-gradient-to-r from-purple-950/20 to-black/40">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[color:var(--accent-purple)]/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[color:var(--accent-purple)]/10 border border-[color:var(--accent-purple)]/20 text-[color:var(--accent-purple)] text-xs font-black uppercase tracking-widest">
              <Crown size={14} /> Administrator Control Center
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Admin Dashboard</h1>
            <p className="text-[color:var(--text-muted)] text-base max-w-xl">
              System-wide metrics, registered user profiles, and CRUD items moderation tools.
            </p>
          </div>
        </div>
      </div>

      {success && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-3">
          <ShieldCheck size={20} />
          {success}
        </motion.div>
      )}

      {error && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-3">
          <ShieldAlert size={20} />
          {error}
        </motion.div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 hover:border-[color:var(--accent-purple)] transition-all">
          <div className="flex justify-between items-center">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Total Registered Users</span>
            <Users size={24} className="text-[color:var(--accent-purple)]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-5xl font-black text-white tracking-tight">{users.length}</h3>
            <p className="text-xs text-[color:var(--text-muted)] font-semibold">
              {adminCount} Admins • {userCount} Standard Users
            </p>
          </div>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 hover:border-[color:var(--accent-blue)] transition-all">
          <div className="flex justify-between items-center">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Total CRUD Items</span>
            <ClipboardList size={24} className="text-[color:var(--accent-blue)]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-5xl font-black text-white tracking-tight">{items.length}</h3>
            <p className="text-xs text-[color:var(--text-muted)] font-semibold">
              Stored across assignment_items collection
            </p>
          </div>
        </div>

        <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-4 hover:border-[color:var(--accent-green)] transition-all">
          <div className="flex justify-between items-center">
            <span className="text-xs font-black text-gray-400 uppercase tracking-widest">System Status</span>
            <ShieldCheck size={24} className="text-[color:var(--accent-green)]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-4xl font-black text-[color:var(--accent-green)] tracking-tight">ACTIVE</h3>
            <p className="text-xs text-[color:var(--text-muted)] font-semibold">
              Firebase Security Rules & Hosting online
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* User Profiles Panel */}
        <div className="glass-panel p-6 md:p-8 rounded-[2rem] border border-white/10 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <h3 className="text-2xl font-black text-white tracking-tight">Registered Users</h3>
            <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs font-bold">
              {users.length} Users Total
            </span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {users.map(u => (
              <div key={u.uid} className="p-4 rounded-2xl bg-black/30 border border-white/5 flex items-center justify-between gap-4 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-tr from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] p-0.5">
                    <img 
                      src={`https://api.dicebear.com/7.x/notionists/svg?seed=${u.displayName || u.email}&backgroundColor=transparent`} 
                      alt="Avatar" 
                      className="w-full h-full rounded-lg bg-[#0F0F13] object-cover" 
                    />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white max-w-[150px] truncate">{u.displayName || 'No Name'}</h4>
                      {u.role === 'admin' ? (
                        <span className="px-2 py-0.5 rounded text-[8px] font-black bg-[color:var(--accent-purple)]/25 text-[color:var(--accent-purple)] uppercase tracking-wider">
                          Admin
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[8px] font-black bg-white/10 text-gray-400 uppercase tracking-wider">
                          User
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 max-w-[180px] truncate">{u.email}</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="flex items-center justify-end gap-1.5 text-[color:var(--accent-purple)]">
                    <Coins size={12} />
                    <span className="text-xs font-black">{u.credits || 0} SC</span>
                  </div>
                  <p className="text-[10px] text-gray-500">Lv: {u.level || 'JR'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CRUD Items Moderation Panel */}
        <div className="glass-panel p-6 md:p-8 rounded-[2rem] border border-white/10 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <h3 className="text-2xl font-black text-white tracking-tight">CRUD Items Moderation</h3>
            <span className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs font-bold">
              {items.length} Items Total
            </span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {items.length === 0 ? (
              <div className="text-center py-10 text-gray-500">No items in Firestore yet.</div>
            ) : (
              items.map(item => (
                <div key={item.id} className="p-4 rounded-2xl bg-black/30 border border-white/5 flex items-center justify-between gap-4 hover:border-white/10 transition-colors">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white line-clamp-1">{item.title}</h4>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${item.priority === 'High' ? 'bg-red-500/20 text-red-400' : item.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                        {item.priority || 'Medium'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
                    <p className="text-[10px] text-gray-600 font-semibold">
                      Created By: <span className="text-white/60">{item.createdByName || 'Unknown'}</span>
                    </p>
                  </div>

                  <button 
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors"
                    title="Moderate Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
