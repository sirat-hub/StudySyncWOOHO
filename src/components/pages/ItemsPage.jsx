import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function ItemsPage() {
  const { currentUser, userProfile } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'assignment_items'));
      const itemsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setItems(itemsList);
    } catch (error) {
      console.error("Error fetching items: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteDoc(doc(db, 'assignment_items', id));
        setItems(items.filter(item => item.id !== id));
      } catch (error) {
        console.error("Error deleting item: ", error);
      }
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in pt-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2">Items Directory</h1>
          <p className="text-[color:var(--text-muted)]">Manage your assignment items (CRUD Operations).</p>
        </div>
        <Link 
          to="/items/create" 
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[var(--accent-purple)] to-[var(--accent-blue)] text-[#050508] font-bold hover:scale-105 transition-all shadow-[0_0_20px_var(--accent-purple)]"
        >
          <Plus size={20} />
          Create Item
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-[color:var(--accent-purple)] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : items.length === 0 ? (
        <div className="glass-panel p-10 rounded-3xl text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">No items found</h3>
          <p className="text-[color:var(--text-muted)]">Get started by creating your first item.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={item.id} 
              className="glass-panel p-6 rounded-3xl space-y-4 hover:border-[color:var(--accent-purple)] transition-all flex flex-col"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-white line-clamp-1">{item.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.priority === 'High' ? 'bg-red-500/20 text-red-400' : item.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                  {item.priority || 'Normal'}
                </span>
              </div>
              <p className="text-[color:var(--text-muted)] line-clamp-3 flex-1">{item.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <Link to={`/items/${item.id}`} className="p-2 rounded-full hover:bg-white/10 text-[color:var(--text-main)] transition-colors" title="View Details">
                  <Eye size={18} />
                </Link>
                <div className="flex items-center gap-2">
                  {(userProfile?.role === 'admin' || item.createdBy === currentUser?.uid) && (
                    <>
                      <Link to={`/items/${item.id}/edit`} className="p-2 rounded-full hover:bg-[color:var(--accent-blue)]/20 text-[color:var(--accent-blue)] transition-colors" title="Edit">
                        <Edit2 size={18} />
                      </Link>
                      <button onClick={() => handleDelete(item.id)} className="p-2 rounded-full hover:bg-red-500/20 text-red-500 transition-colors" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
