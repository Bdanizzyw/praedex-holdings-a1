import { useState, useEffect, useRef } from 'react';
// import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import Navbar from '../components/Navbar';
import { Send, MessageSquare, ArrowLeft } from 'lucide-react';

export default function Messages() {
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    loadConversations();

    // Mock subscriptions for local development
    // const unsubConv = base44.entities.Conversation.subscribe((event) => {
    //   if (event.type === 'update') setConversations(prev => prev.map(c => c.id === event.id ? event.data : c));
    //   else if (event.type === 'create') setConversations(prev => [event.data, ...prev]);
    // });
    // return () => unsubConv();
  }, []);

  useEffect(() => {
    if (!activeConv) return;
    // Mock message subscription for local development
    // const unsubMsg = base44.entities.Message.subscribe((event) => {
    //   if (event.data?.conversation_id !== activeConv.id) return;
    //   if (event.type === 'create') setMessages(prev => [...prev, event.data]);
    // });
    // return () => unsubMsg();
    // Mock messages
    setMessages([
      { id: 1, content: 'Hello, is this property still available?', sender_email: activeConv.buyer_email, created_at: new Date() },
      { id: 2, content: 'Yes, it is! Would you like to schedule a viewing?', sender_email: user.email, created_at: new Date() },
    ]);
  }, [activeConv?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadConversations = async () => {
    setLoading(true);
    // Mock conversations for local development
    const mockConvs = [
      { id: 1, buyer_name: 'John Doe', buyer_email: 'john@example.com', agent_email: user.email, property_title: 'Beautiful Apartment', last_message: 'Is this still available?', unread_count: 2, last_message_date: new Date() },
      { id: 2, buyer_name: 'Jane Smith', buyer_email: 'jane@example.com', agent_email: user.email, property_title: 'Cozy House', last_message: 'Can we schedule a tour?', unread_count: 0, last_message_date: new Date() },
    ];
    setConversations(mockConvs);
    setLoading(false);
  };

  const selectConversation = async (conv) => {
    setActiveConv(conv);
    // Mock messages loading
    const mockMsgs = [
      { id: 1, content: 'Hello, is this property still available?', sender_email: conv.buyer_email, created_at: new Date() },
      { id: 2, content: 'Yes, it is! Would you like to schedule a viewing?', sender_email: user.email, created_at: new Date() },
    ];
    setMessages(mockMsgs);
    // Mock mark as read
    if (conv.unread_count > 0) {
      setConversations(cs => cs.map(c => c.id === conv.id ? { ...c, unread_count: 0 } : c));
    }
  };

  const sendMessage = async () => {
    if (!newMsg.trim() || !activeConv) return;
    setSending(true);
    // Mock send message
    const mockMsg = {
      id: Date.now(),
      content: newMsg,
      sender_email: user.email,
      created_at: new Date(),
    };
    setMessages(m => [...m, mockMsg]);
    setConversations(cs => cs.map(c => c.id === activeConv.id ? { ...c, last_message: newMsg } : c));
    setNewMsg('');
    setSending(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <div className="pt-16 max-w-6xl mx-auto px-6 py-8">
        <div className="mb-6">
          <p className="text-xs text-gold tracking-widest uppercase mb-1">Inbox</p>
          <h1 className="text-2xl font-light text-foreground">Messages</h1>
        </div>

        <div className="bg-onyx border border-border rounded-xl overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
          <div className="flex h-full">
            {/* Conversation List */}
            <div className={`w-full md:w-80 border-r border-border flex flex-col ${activeConv ? 'hidden md:flex' : 'flex'}`}>
              <div className="p-4 border-b border-border">
                <p className="text-xs text-muted-foreground">{conversations.length} conversations</p>
              </div>
              <div className="flex-1 overflow-y-auto">
                {loading ? (
                  <div className="p-4 space-y-3">
                    {Array(4).fill(0).map((_, i) => <div key={i} className="h-14 bg-secondary rounded animate-pulse" />)}
                  </div>
                ) : conversations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-6">
                    <MessageSquare size={32} className="text-gold/20 mb-3" />
                    <p className="text-sm text-muted-foreground">No messages yet</p>
                  </div>
                ) : (
                  conversations.map(conv => (
                    <button
                      key={conv.id}
                      onClick={() => selectConversation(conv)}
                      className={`w-full p-4 flex items-start gap-3 hover:bg-secondary transition-colors text-left border-b border-border/50 ${activeConv?.id === conv.id ? 'bg-secondary' : ''}`}
                    >
                      <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-obsidian font-semibold text-xs">
                          {conv.buyer_email === user.email
                            ? (conv.agent_name || conv.agent_email || 'A')[0].toUpperCase()
                            : (conv.buyer_name || conv.buyer_email || 'U')[0].toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {conv.buyer_email === user.email ? (conv.agent_name || conv.agent_email) : (conv.buyer_name || conv.buyer_email)}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{conv.property_title}</p>
                        <p className="text-xs text-muted-foreground truncate mt-0.5 opacity-70">{conv.last_message}</p>
                      </div>
                      {conv.unread_count > 0 && (
                        <span className="w-4 h-4 rounded-full bg-gold text-obsidian text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {conv.unread_count}
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat window */}
            <div className={`flex-1 flex flex-col ${activeConv ? 'flex' : 'hidden md:flex'}`}>
              {!activeConv ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                  <MessageSquare size={40} className="text-gold/20 mb-3" />
                  <p className="text-sm text-muted-foreground">Select a conversation to start messaging</p>
                </div>
              ) : (
                <>
                  {/* Chat header */}
                  <div className="p-4 border-b border-border flex items-center gap-3">
                    <button onClick={() => setActiveConv(null)} className="md:hidden text-muted-foreground">
                      <ArrowLeft size={18} />
                    </button>
                    <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
                      <span className="text-obsidian font-semibold text-xs">
                        {activeConv.buyer_email === user.email
                          ? (activeConv.agent_name || 'A')[0].toUpperCase()
                          : (activeConv.buyer_name || 'U')[0].toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {activeConv.buyer_email === user.email ? (activeConv.agent_name || activeConv.agent_email) : (activeConv.buyer_name || activeConv.buyer_email)}
                      </p>
                      <p className="text-xs text-muted-foreground">{activeConv.property_title}</p>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {messages.map(msg => {
                      const isMe = msg.sender_email === user.email;
                      return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[75%] rounded-xl px-4 py-2.5 text-sm ${isMe ? 'bg-gold text-obsidian' : 'bg-secondary text-foreground'}`}>
                            <p>{msg.content}</p>
                            <p className={`text-xs mt-1 ${isMe ? 'text-obsidian/60' : 'text-muted-foreground'}`}>
                              {new Date(msg.created_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={bottomRef} />
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-border">
                    <div className="flex gap-3 items-end">
                      <textarea
                        rows={1}
                        value={newMsg}
                        onChange={e => setNewMsg(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message... (Enter to send)"
                        className="flex-1 bg-secondary border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold outline-none resize-none"
                      />
                      <button
                        onClick={sendMessage}
                        disabled={!newMsg.trim() || sending}
                        className="p-3 bg-gold text-obsidian rounded-lg hover:bg-gold-amber transition-colors disabled:opacity-50"
                      >
                        <Send size={15} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}