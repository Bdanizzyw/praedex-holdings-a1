import { useState, useEffect } from 'react';
// import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Building2, Home, TreePine, Warehouse, Tent } from 'lucide-react';
import Footer from '../components/Footer';

const CATEGORIES = [
  { icon: Home, label: 'Residential', value: 'residential', desc: 'Houses, apartments & condos' },
  { icon: Tent, label: 'Short-Stay', value: 'airbnb', desc: 'Holiday rentals & Airbnb' },
  { icon: TreePine, label: 'Land', value: 'land', desc: 'Plots, farms & land parcels' },
  { icon: Building2, label: 'Commercial', value: 'commercial', desc: 'Offices, retail & hotels' },
  { icon: Warehouse, label: 'Industrial', value: 'industrial', desc: 'Warehouses & factories' },
];



export default function Landing() {
  const navigate = useNavigate();
  const [detecting, setDetecting] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [stats, setStats] = useState({ listings: 0, cities: 0, value: 0 });

  useEffect(() => {
    // Mock stats
    setStats({ listings: 150, cities: 25, value: 50000000 });
  }, []);

  const handleDetectLocation = () => {
    setDetecting(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const params = new URLSearchParams({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            ...(selectedType && { type: selectedType }),
          });
          navigate(`/explore?${params.toString()}`);
        },
        () => {
          navigate(selectedType ? `/explore?type=${selectedType}` : '/explore');
          setDetecting(false);
        }
      );
    } else {
      navigate('/explore');
      setDetecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian">
      {/* Hero */}
      <div className="relative min-h-screen flex flex-col">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=90"
            alt="Luxury Architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/50 to-obsidian" />
        </div>

        {/* Nav */}
        <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm gold-gradient flex items-center justify-center">
              <MapPin size={16} className="text-obsidian" />
            </div>
            <span className="font-semibold tracking-tight text-white">
              PRAEDEX <span style={{ color: '#D4AF37' }} className="font-light">HOLDING</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/explore')}
              className="text-sm text-white/70 hover:text-white transition-colors hidden md:block"
            >
              Browse All
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="text-sm text-white/70 hover:text-white transition-colors hidden md:block"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/list-property')}
              className="text-sm px-4 py-2 border border-gold text-gold hover:bg-gold hover:text-obsidian transition-all duration-200 rounded"
            >
              List Property
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center pb-20">
          <div className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs text-muted-foreground tracking-widest uppercase">Location-Powered Discovery</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light text-white mb-4 leading-tight tracking-tight">
            Find Property
            <br />
            <span className="font-display italic" style={{ color: '#D4AF37' }}>Exactly Where</span>
            <br />
            You Need It
          </h1>

          <p className="text-base md:text-lg text-white/60 max-w-xl mb-10 leading-relaxed">
            Praedex uses real-time location intelligence to surface the finest residential, commercial, and investment properties near you — instantly.
          </p>

          {/* Category selector */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {CATEGORIES.map(({ label, value, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setSelectedType(selectedType === value ? '' : value)}
                className={`flex items-center gap-2 px-4 py-2 rounded text-sm transition-all duration-200 ${
                  selectedType === value
                    ? 'bg-gold text-obsidian font-medium'
                    : 'glass text-white/70 hover:text-white hover:border-gold/50'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={handleDetectLocation}
            disabled={detecting}
            className="group flex items-center gap-3 px-8 py-4 bg-gold text-obsidian font-semibold rounded transition-all duration-200 hover:bg-gold-amber hover:scale-105 disabled:opacity-70 text-base"
          >
            <MapPin size={18} className={detecting ? 'animate-pulse' : ''} />
            {detecting ? 'Detecting Location...' : 'Detect My Location'}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-xs text-white/30 mt-4">
            Or <button onClick={() => navigate('/explore')} className="underline hover:text-white/60">browse all listings</button>
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-onyx border-y border-border">
        <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: stats.listings.toLocaleString(), label: 'Active Listings' },
            { value: `${stats.cities}`, label: 'Cities Covered' },
            { value: stats.value >= 1e9 ? `$${(stats.value/1e9).toFixed(1)}B` : stats.value >= 1e6 ? `$${(stats.value/1e6).toFixed(0)}M` : `$${(stats.value/1e3).toFixed(0)}K`, label: 'Total Property Value' },
            { value: 'Live', label: 'Real-Time Data' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-3xl md:text-4xl font-light text-gold mb-1">{value}</p>
              <p className="text-xs text-muted-foreground tracking-wide uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-10">
          <p className="text-xs tracking-widest uppercase text-gold mb-2">Property Categories</p>
          <h2 className="text-3xl md:text-4xl font-light text-foreground">
            Every Asset Class,<br />
            <span className="font-display italic text-gold">One Platform</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map(({ icon: Icon, label, value, desc }) => (
            <button
              key={value}
              onClick={() => navigate(`/explore?type=${value}`)}
              className="group p-6 bg-onyx border border-border rounded-lg text-left hover:border-gold/40 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded gold-gradient flex items-center justify-center mb-4">
                <Icon size={18} className="text-obsidian" />
              </div>
              <p className="font-medium text-sm text-foreground mb-1">{label}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="relative rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=80"
            alt="List your property"
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/70 flex items-center justify-center flex-col gap-4">
            <h3 className="text-2xl md:text-3xl font-light text-white text-center">
              Ready to list your <span className="font-display italic text-gold">property?</span>
            </h3>
            <button
              onClick={() => navigate('/list-property')}
              className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-obsidian transition-all duration-200 rounded font-medium text-sm"
            >
              Get Started — It's Free
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}