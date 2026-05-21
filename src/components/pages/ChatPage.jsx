import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Search, MessageSquare, Shield, Smile, Sparkles, Coins, Crown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../firebase';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { getAllUsers } from '../../database/userDb';

export default function ChatPage() {
  const { currentUser, userProfile } = useAuth();
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePeer, setActivePeer] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [usersLoading, setUsersLoading] = useState(true);
  
  const messagesEndRef = useRef(null);

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setUsersLoading(true);
        const allUsers = await getAllUsers();
        // Exclude current logged-in user from the peer directory list
        const filtered = allUsers.filter(u => u.uid !== currentUser?.uid);
        setUsers(filtered);
      } catch (err) {
        console.error("Error loading chat peers:", err);
      } finally {
        setUsersLoading(false);
      }
    };
    if (currentUser) {
      fetchUsers();
    }
  }, [currentUser]);

  // Combined sorted UID chatId builder
  const getChatId = (uid1, uid2) => {
    return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
  };

  // Real-time messages sync
  useEffect(() => {
    if (!activePeer || !currentUser) {
      setMessages([]);
      return;
    }

    const chatId = getChatId(currentUser.uid, activePeer.uid);
    const q = query(
      collection(db, 'chats'),
      where('chatId', '==', chatId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = [];
      snapshot.forEach(doc => {
        msgs.push({ id: doc.id, ...doc.data() });
      });
      
      // Sort messages locally by timestamp to bypass composite index requirement
      msgs.sort((a, b) => {
        const timeA = a.timestamp?.toDate ? a.timestamp.toDate().getTime() : 0;
        const timeB = b.timestamp?.toDate ? b.timestamp.toDate().getTime() : 0;
        return timeA - timeB;
      });

      setMessages(msgs);
    }, (error) => {
      console.error("Error fetching real-time messages:", error);
    });

    return () => unsubscribe();
  }, [activePeer, currentUser]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activePeer) return;

    try {
      const chatId = getChatId(currentUser.uid, activePeer.uid);
      await addDoc(collection(db, 'chats'), {
        chatId,
        senderId: currentUser.uid,
        senderName: userProfile?.displayName || currentUser.email.split('@')[0],
        receiverId: activePeer.uid,
        text: newMessage,
        timestamp: serverTimestamp()
      });
      setNewMessage('');
    } catch (err) {
      console.error("Error writing message to Firestore:", err);
    }
  };

  const filteredUsers = users.filter(u => 
    (u.displayName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl mx-auto pt-6 min-h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
      
      {/* PEERS DIRECTORY PANEL */}
      <aside className="w-full lg:w-80 flex flex-col gap-4">
        <div className="glass-panel p-6 rounded-[2rem] border border-white/10 flex flex-col gap-4 h-[250px] lg:h-[calc(100vh-12rem)] min-h-[400px]">
          
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-white tracking-tight">Study Peers</h2>
            <div className="flex items-center gap-1 text-[color:var(--accent-purple)] text-xs font-bold">
              <Sparkles size={14} className="animate-pulse" />
              <span>SYNCED</span>
            </div>
          </div>

          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/40 border border-white/5 focus:border-[color:var(--accent-purple)] outline-none text-white text-sm transition-all placeholder:text-gray-500"
            />
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
            {usersLoading ? (
              <div className="flex justify-center items-center py-10">
                <div className="w-8 h-8 border-2 border-[color:var(--accent-purple)] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-10 text-gray-500 text-xs font-semibold">No other peers synced.</div>
            ) : (
              filteredUsers.map(u => (
                <div 
                  key={u.uid} 
                  onClick={() => setActivePeer(u)}
                  className={`p-3 rounded-2xl flex items-center justify-between gap-3 cursor-pointer transition-all border ${activePeer?.uid === u.uid ? 'bg-gradient-to-r from-[color:var(--accent-purple)]/20 to-black/20 border-[color:var(--accent-purple)]' : 'bg-black/20 hover:bg-white/5 border-transparent'}`}
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={`https://api.dicebear.com/7.x/notionists/svg?seed=${u.displayName || u.email}&backgroundColor=transparent`} 
                      alt="Avatar" 
                      className="w-10 h-10 rounded-xl bg-black/50 border border-white/10" 
                    />
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-white text-sm max-w-[120px] truncate">{u.displayName || 'No Name'}</h4>
                        {u.role === 'admin' && (
                          <Crown size={12} className="text-[color:var(--accent-purple)]" />
                        )}
                      </div>
                      <p className="text-[10px] text-gray-500 max-w-[140px] truncate">{u.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-[color:var(--accent-purple)] font-black">
                    <Coins size={10} />
                    <span>{u.credits || 0}</span>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </aside>

      {/* CHAT INTERACTIVE PANEL */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activePeer ? (
            <motion.div 
              key="chat-room"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}
              className="glass-panel rounded-[2rem] border border-white/10 flex flex-col h-[calc(100vh-12rem)] min-h-[450px]"
            >
              {/* Chat Header */}
              <div className="p-5 border-b border-white/5 flex items-center justify-between bg-black/10">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src={`https://api.dicebear.com/7.x/notionists/svg?seed=${activePeer.displayName || activePeer.email}&backgroundColor=transparent`} 
                      alt="Avatar" 
                      className="w-11 h-11 rounded-full bg-black/60 border border-white/10" 
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#15151b] animate-pulse"></div>
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base leading-tight">{activePeer.displayName || 'Synced Peer'}</h3>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-wider">Level: {activePeer.level || 'JR'}</p>
                  </div>
                </div>
                {activePeer.role === 'admin' && (
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[color:var(--accent-purple)]/10 border border-[color:var(--accent-purple)]/20 text-[color:var(--accent-purple)] text-[10px] font-black uppercase tracking-widest">
                    <Shield size={12} /> Administrator
                  </div>
                )}
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-black/5">
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[color:var(--accent-purple)]/10 flex items-center justify-center border border-[color:var(--accent-purple)]/20 text-[color:var(--accent-purple)]">
                      <MessageSquare size={20} />
                    </div>
                    <h4 className="text-white font-bold text-sm">Secure Chat Sync Initiated</h4>
                    <p className="text-xs text-gray-500 max-w-xs">Type a message below to start peer communication. All conversations are fully protected.</p>
                  </div>
                ) : (
                  messages.map(msg => {
                    const isMe = msg.senderId === currentUser.uid;
                    return (
                      <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-2xl px-4 py-3 flex flex-col gap-1 shadow-lg ${isMe ? 'bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] text-[#050508] rounded-tr-none' : 'bg-[#1C1C22]/80 border border-white/5 text-white rounded-tl-none'}`}>
                          <p className="text-sm font-semibold leading-relaxed break-words">{msg.text}</p>
                          <span className={`text-[9px] font-bold self-end opacity-60`}>
                            {msg.timestamp ? new Date(msg.timestamp.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Syncing...'}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 flex gap-3 bg-black/10">
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={`Send sync message to ${activePeer.displayName || 'peer'}...`}
                  className="flex-1 px-5 py-4 rounded-xl bg-black/40 border border-white/5 focus:border-[color:var(--accent-purple)] outline-none text-white text-sm transition-all placeholder:text-gray-500"
                />
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="px-5 rounded-xl bg-gradient-to-r from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] hover:scale-[1.02] active:scale-[0.98] transition-all text-[#050508] disabled:opacity-50 disabled:scale-100 flex items-center justify-center"
                >
                  <Send size={18} />
                </button>
              </form>

            </motion.div>
          ) : (
            <motion.div 
              key="chat-empty"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="glass-panel rounded-[2rem] border border-white/10 flex flex-col items-center justify-center text-center p-8 h-[calc(100vh-12rem)] min-h-[450px] relative overflow-hidden"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[color:var(--accent-purple)]/5 blur-[80px] rounded-full pointer-events-none" />
              <div className="w-20 h-20 bg-gradient-to-tr from-[color:var(--accent-purple)] to-[color:var(--accent-blue)] rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(196,161,255,0.3)] mb-6 hover:rotate-12 transition-transform">
                <MessageSquare size={36} className="text-[#050508]" />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight uppercase mb-3">Sync Messenger</h2>
              <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
                Connect and collaborate with university classmates in real-time. Select any peer from the directory to start a secure conversation.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

    </div>
  );
}
