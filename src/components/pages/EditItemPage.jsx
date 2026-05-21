import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function EditItemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
  });

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const docRef = doc(db, 'assignment_items', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          
          // Secure direct URL access verification
          if (data.createdBy && data.createdBy !== currentUser?.uid && userProfile?.role !== 'admin') {
            alert("Access Denied: You do not have permission to edit this item.");
            navigate('/items');
            return;
          }

          setFormData({
            title: data.title || '',
            description: data.description || '',
            priority: data.priority || 'Medium',
          });
        } else {
          console.log("No such document!");
          navigate('/items');
        }
      } catch (error) {
        console.error("Error fetching document:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id, navigate, currentUser, userProfile]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const docRef = doc(db, 'assignment_items', id);
      await updateDoc(docRef, formData);
      navigate(`/items/${id}`);
    } catch (error) {
      console.error("Error updating document: ", error);
      alert("Failed to update item.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20 pt-32">
        <div className="w-12 h-12 border-4 border-[color:var(--accent-purple)] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-fade-in pt-10">
      <div className="flex items-center gap-4">
        <Link to={`/items/${id}`} className="p-2 rounded-full hover:bg-white/10 text-white transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2">Edit Item</h1>
          <p className="text-[color:var(--text-muted)]">Update existing document in Firestore.</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-white ml-1">Title</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-[#050508]/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[color:var(--accent-purple)] transition-colors placeholder:text-white/20"
              placeholder="Enter item title..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white ml-1">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full bg-[#050508]/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[color:var(--accent-purple)] transition-colors placeholder:text-white/20 resize-none"
              placeholder="Enter detailed description..."
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-white ml-1">Priority</label>
            <select 
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full bg-[#050508] border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[color:var(--accent-purple)] transition-colors appearance-none"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)] text-[#050508] font-bold text-lg hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100"
          >
            {saving ? <Loader2 size={24} className="animate-spin" /> : <Save size={24} />}
            {saving ? 'Updating...' : 'Update Item'}
          </button>
        </form>
      </div>
    </div>
  );
}
