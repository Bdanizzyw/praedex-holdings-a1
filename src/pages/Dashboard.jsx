// @ts-nocheck
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import Navbar from '../components/Navbar';
import { Eye, Building2, MessageSquare, TrendingUp, Plus, Edit, Trash2, ToggleLeft } from 'lucide-react';

const STATUS_COLORS = {
  active: 'text-emerald-400',
  sold: 'text-muted-foreground',
  rented: 'text-blue-400',
  pending: 'text-yellow-400',
};

export default function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('listings');
  const [deleting, setDeleting] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    load();

    // Mock subscriptions for local development
    // const unsubProp = base44.entities.Property.subscribe((event) => {
    //   if (event.data?.created_by !== user.email && event.type !== 'delete') return;
    //   if (event.type === 'create') setProperties(prev => [event.data, ...prev]);
    //   else if (event.type === 'update') setProperties(prev => prev.map(p => p.id === event.id ? event.data : p));
    //   else if (event.type === 'delete') setProperties(prev => prev.filter(p => p.id !== event.id));
    // });

    // const unsubConv = base44.entities.Conversation.subscribe((event) => {
    //   if (event.type === 'create') setConversations(prev => [event.data, ...prev]);
    //   else if (event.type === 'update') setConversations(prev => prev.map(c => c.id === event.id ? event.data : c));
    //   else if (event.type === 'delete') setConversations(prev => prev.filter(c => c.id !== event.id));
    // });

    // return () => { unsubProp(); unsubConv(); };
  }, []);

  const load = async () => {
    setLoading(true);
    // Mock data for local development
    const mockProps = [
      { id: 1, title: 'Beautiful Apartment', address: '123 Main St', price: 250000, status: 'active', views: 45, created_by: 'local@example.com' },
      { id: 2, title: 'Cozy House', address: '456 Elm St', price: 350000, status: 'sold', views: 23, created_by: 'local@example.com' },
    ];
    const mockConvs = [
      { id: 1, buyer_name: 'John Doe', buyer_email: 'john@example.com', property_title: 'Beautiful Apartment', last_message: 'Is this still available?', unread_count: 2, last_message_date: new Date() },
    ];
    setProperties(mockProps);
    setConversations(mockConvs);
    setLoading(false);
  };

  const handleStatusChange = async (id, status) => {
    // Mock update for local development
    setProperties(p => p.map(x => x.id === id ? { ...x, status } : x));
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    // Mock delete for local development
    setProperties(p => p.filter(x => x.id !== id));
    setDeleting(null);
  };

  const totalViews = properties.reduce((s, p) => s + (p.views || 0), 0);
  const activeListings = properties.filter(p => p.status === 'active').length;
  const unreadMessages = conversations.reduce((s, c) => s + (c.unread_count || 0), 0);

  const STATS = [
    { label: 'Total Views', value: totalViews.toLocaleString(), icon: Eye, color: 'text-gold' },
    { label: 'Active Listings', value: activeListings, icon: Building2, color: 'text-emerald-400' },
    { label: 'New Leads', value: unreadMessages, icon: MessageSquare, color: 'text-blue-400' },
    { label: 'Total Listings', value: properties.length, icon: TrendingUp, color: 'text-gold-amber' },
  ];

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />

      <div className="pt-16 max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs text-gold tracking-widest uppercase mb-1">The Vault</p>
            <h1 className="text-2xl font-light text-foreground">
              Welcome back, {user?.full_name?.split(' ')[0] || 'Agent'}
            </h1>
          </div>
          <button
            onClick={() => navigate('/list-property')}
            className="flex items-center gap-2 px-4 py-2.5 bg-gold text-obsidian font-medium rounded text-sm hover:bg-gold-amber transition-colors"
          >
            <Plus size={14} /> New Listing
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-onyx border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                <Icon size={16} className={color} />
              </div>
              <p className={`font-display text-3xl font-light ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-border">
          {['listings', 'messages'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm capitalize transition-colors border-b-2 -mb-px ${
                tab === t ? 'border-gold text-gold' : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-onyx rounded-xl h-16 animate-pulse border border-border" />
            ))}
          </div>
        ) : tab === 'listings' ? (
          <div className="space-y-3">
            {properties.length === 0 ? (
              <div className="text-center py-16">
                <Building2 size={40} className="text-gold/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm mb-4">No listings yet</p>
                <button onClick={() => navigate('/list-property')} className="px-5 py-2 bg-gold text-obsidian rounded text-sm font-medium">
                  Create Your First Listing
                </button>
              </div>
            ) : (
              properties.map(p => (
                <div key={p.id} className="bg-onyx border border-border rounded-xl p-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={p.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200&q=60'}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.address}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gold">${Number(p.price).toLocaleString()}</span>
                      <span className={`text-xs capitalize ${STATUS_COLORS[p.status]}`}>{p.status}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Eye size={10} /> {p.views || 0}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={p.status}
                      onChange={e => handleStatusChange(p.id, e.target.value)}
                      className="text-xs bg-secondary border border-border rounded px-2 py-1 text-foreground outline-none focus:border-gold hidden sm:block"
                    >
                      {['active', 'pending', 'sold', 'rented'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => navigate(`/property/${p.id}`)}
                      className="p-2 text-muted-foreground hover:text-foreground rounded transition-colors"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      disabled={deleting === p.id}
                      className="p-2 text-muted-foreground hover:text-destructive rounded transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {conversations.length === 0 ? (
              <div className="text-center py-16">
                <MessageSquare size={40} className="text-gold/20 mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No messages yet</p>
              </div>
            ) : (
              conversations.map(c => (
                <button
                  key={c.id}
                  onClick={() => navigate(`/messages?conv=${c.id}`)}
                  className="w-full bg-onyx border border-border rounded-xl p-4 flex items-center gap-4 hover:border-gold/30 transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                    <span className="text-obsidian font-semibold text-sm">
                      {(c.buyer_name || c.buyer_email || 'U')[0].toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{c.buyer_name || c.buyer_email}</p>
                    <p className="text-xs text-muted-foreground truncate">{c.property_title}</p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{c.last_message}</p>
                  </div>
                  {c.unread_count > 0 && (
                    <span className="w-5 h-5 rounded-full bg-gold flex items-center justify-center text-xs text-obsidian font-bold">
                      {c.unread_count}
                    </span>
                  )}
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}