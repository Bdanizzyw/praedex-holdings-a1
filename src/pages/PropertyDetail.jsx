import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  MapPin, Bed, Bath, Maximize2, Eye, MessageSquare, Phone, ChevronLeft,
  ChevronRight, Building2, Calendar, Share2, Heart
} from 'lucide-react';

const TYPE_LABELS = {
  residential: 'Residential', airbnb: 'Short-Stay', land: 'Land',
  commercial: 'Commercial', industrial: 'Industrial',
};
const PRICE_LABELS = { sale: 'For Sale', rent: '/mo', lease: '/lease', nightly: '/night' };

export default function PropertyDetail() {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const params = new URLSearchParams(window.location.search);
  const id = window.location.pathname.split('/property/')[1];

  useEffect(() => {
    if (!id) return;
    loadProperty();
  }, [id]);

  const loadProperty = async () => {
    setLoading(true);
    // Mock property data
    const mockProperty = {
      id: id || 1,
      title: 'Beautiful Mock Property',
      address: '123 Mock St, Mock City',
      price: 250000,
      type: 'residential',
      transaction_type: 'sale',
      bedrooms: 3,
      bathrooms: 2,
      area: 1500,
      description: 'This is a mock property for local development.',
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'],
      views: 45,
      created_at: new Date(),
      agent_name: 'Mock Agent',
      agent_email: 'agent@mock.com'
    };
    setProperty(mockProperty);
    setLoading(false);
  };

  const handleSendMessage = async () => {
    if (!message.trim() || !property) return;
    setSending(true);
    // Mock send message
    console.log('Mock message sent:', message);
    setMessage('');
    setSent(true);
    setSending(false);
  };

  if (loading) return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-gold border-t-transparent animate-spin" />
    </div>
  );

  if (!property) return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center">
      <p className="text-muted-foreground">Property not found.</p>
    </div>
  );

  const images = property.images?.length > 0 ? property.images : [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'
  ];

  const formatPrice = (price) => {
    if (price >= 1000000) return `$${(price / 1000000).toFixed(2)}M`;
    if (price >= 1000) return `$${(price / 1000).toFixed(0)}K`;
    return `$${price?.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />

      <div className="pt-16">
        {/* Back */}
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ChevronLeft size={16} /> Back to listings
          </button>
        </div>

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Image Scroll-Wall */}
            <div>
              <div className="relative rounded-xl overflow-hidden mb-3 aspect-[4/3]">
                <img
                  src={images[imgIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />

                {/* Nav buttons */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setImgIndex(i => (i - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 glass w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={() => setImgIndex(i => (i + 1) % images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 glass w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="glass text-xs px-2 py-1 rounded text-gold">{TYPE_LABELS[property.property_type]}</span>
                  {property.featured && <span className="bg-gold text-obsidian text-xs px-2 py-1 rounded font-medium">Featured</span>}
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-1 glass px-2 py-1 rounded text-xs text-muted-foreground">
                  <Eye size={11} /> {property.views || 0} views
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setImgIndex(i)} className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-all ${i === imgIndex ? 'border-gold' : 'border-transparent'}`}>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">About</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{property.description || 'No description provided.'}</p>
              </div>

              {/* Amenities */}
              {property.amenities?.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map(a => (
                      <span key={a} className="text-xs px-3 py-1.5 bg-secondary rounded border border-border text-muted-foreground">{a}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Sticky Dossier */}
            <div className="lg:sticky lg:top-20 lg:self-start">
              <div className="bg-onyx border border-border rounded-xl p-6">
                {/* Price */}
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{PRICE_LABELS[property.price_type]}</p>
                  <p className="font-display text-4xl font-light text-gold">
                    {formatPrice(property.price)}
                    {property.price_type !== 'sale' && <span className="text-lg text-muted-foreground ml-1">{PRICE_LABELS[property.price_type]}</span>}
                  </p>
                </div>

                <h1 className="text-xl font-medium text-foreground mb-2">{property.title}</h1>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                  <MapPin size={13} className="text-gold flex-shrink-0" />
                  <span>{property.address}{property.city && `, ${property.city}`}{property.country && `, ${property.country}`}</span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6 p-4 bg-secondary rounded-lg">
                  {property.bedrooms > 0 && (
                    <div className="text-center">
                      <Bed size={16} className="text-gold mx-auto mb-1" />
                      <p className="text-sm font-medium">{property.bedrooms}</p>
                      <p className="text-xs text-muted-foreground">Beds</p>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="text-center">
                      <Bath size={16} className="text-gold mx-auto mb-1" />
                      <p className="text-sm font-medium">{property.bathrooms}</p>
                      <p className="text-xs text-muted-foreground">Baths</p>
                    </div>
                  )}
                  {property.area_sqm > 0 && (
                    <div className="text-center">
                      <Maximize2 size={16} className="text-gold mx-auto mb-1" />
                      <p className="text-sm font-medium">{property.area_sqm}</p>
                      <p className="text-xs text-muted-foreground">m²</p>
                    </div>
                  )}
                </div>

                {/* Agent */}
                <div className="p-4 bg-secondary rounded-lg mb-6">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Listed by</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
                      <span className="text-obsidian font-semibold text-sm">
                        {(property.agent_name || property.created_by || 'A')[0].toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{property.agent_name || 'Agent'}</p>
                      <p className="text-xs text-muted-foreground">{property.agent_company || 'Praedex Verified'}</p>
                    </div>
                  </div>
                  {property.agent_phone && (
                    <a href={`tel:${property.agent_phone}`} className="mt-3 flex items-center gap-2 text-xs text-gold hover:text-gold-amber transition-colors">
                      <Phone size={12} /> {property.agent_phone}
                    </a>
                  )}
                </div>

                {/* CTAs */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setShowChat(true)}
                    className="w-full flex items-center justify-center gap-2 py-3 border border-gold text-gold hover:bg-gold hover:text-obsidian transition-all duration-200 rounded font-medium text-sm"
                  >
                    <MessageSquare size={15} /> Message Agent
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 py-3 bg-gold text-obsidian font-semibold rounded hover:bg-gold-amber transition-all duration-200 text-sm">
                    Secure This Listing
                  </button>
                </div>

                <div className="flex gap-3 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-secondary rounded text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Heart size={13} /> Save
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-secondary rounded text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Share2 size={13} /> Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showChat && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-obsidian/80 backdrop-blur-sm p-4">
          <div className="bg-onyx border border-border rounded-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-foreground">Message Agent</h3>
              <button onClick={() => { setShowChat(false); setSent(false); }} className="text-muted-foreground hover:text-foreground">✕</button>
            </div>
            {sent ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold flex items-center justify-center mx-auto mb-3">
                  <MessageSquare size={20} className="text-gold" />
                </div>
                <p className="text-sm font-medium text-foreground">Message Sent!</p>
                <p className="text-xs text-muted-foreground mt-1">The agent will respond shortly.</p>
              </div>
            ) : (
              <>
                <p className="text-xs text-muted-foreground mb-4">Re: {property.title}</p>
                <textarea
                  rows={4}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Hi, I'm interested in this property..."
                  className="w-full bg-secondary border border-border rounded p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold outline-none resize-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim() || sending}
                  className="mt-3 w-full py-3 bg-gold text-obsidian font-semibold rounded text-sm hover:bg-gold-amber transition-colors disabled:opacity-50"
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}