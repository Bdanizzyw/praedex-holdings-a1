import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
// import { base44 } from '@/api/base44Client';
import PropertyCard from '../components/PropertyCard';
import Navbar from '../components/Navbar';
import { MapPin, SlidersHorizontal, X, Search } from 'lucide-react';

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const goldIcon = L.divIcon({
  html: `<div style="width:14px;height:14px;background:#D4AF37;border-radius:50%;border:2px solid #070707;box-shadow:0 0 0 3px rgba(212,175,55,0.3)"></div>`,
  className: '',
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 13, { animate: true });
  }, [center, map]);
  return null;
}

const PROPERTY_TYPES = ['all', 'residential', 'airbnb', 'land', 'commercial', 'industrial'];
const PRICE_TYPES = ['all', 'sale', 'rent', 'lease', 'nightly'];

export default function Explore() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mapCenter, setMapCenter] = useState([6.5244, 3.3792]); // Lagos default
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ type: 'all', priceType: 'all', minPrice: '', maxPrice: '', search: '' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lat = parseFloat(params.get('lat'));
    const lng = parseFloat(params.get('lng'));
    const type = params.get('type');
    if (lat && lng) setMapCenter([lat, lng]);
    if (type) setFilters(f => ({ ...f, type }));
    loadProperties();

    // Mock subscription for local development
    // const unsubscribe = base44.entities.Property.subscribe((event) => {
    //   if (event.type === 'create') {
    //     setProperties(prev => [event.data, ...prev]);
    //   } else if (event.type === 'update') {
    //     setProperties(prev => prev.map(p => p.id === event.id ? event.data : p));
    //   } else if (event.type === 'delete') {
    //     setProperties(prev => prev.filter(p => p.id !== event.id));
    //   }
    // });
    // return () => unsubscribe();
  }, []);

  const loadProperties = async () => {
    setLoading(true);
    // Mock properties data
    const mockProperties = [
      {
        id: 1,
        title: 'Beautiful Apartment',
        address: '123 Main St',
        price: 250000,
        property_type: 'residential',
        price_type: 'sale',
        lat: 40.7128,
        lng: -74.0060,
        images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80'],
        bedrooms: 2,
        bathrooms: 1,
        area: 800
      },
      {
        id: 2,
        title: 'Cozy House',
        address: '456 Elm St',
        price: 350000,
        property_type: 'residential',
        price_type: 'sale',
        lat: 40.7589,
        lng: -73.9851,
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80'],
        bedrooms: 3,
        bathrooms: 2,
        area: 1500
      }
    ];
    setProperties(mockProperties);
    setLoading(false);
  };

  const filtered = properties.filter(p => {
    if (filters.type !== 'all' && p.property_type !== filters.type) return false;
    if (filters.priceType !== 'all' && p.price_type !== filters.priceType) return false;
    if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      return p.title?.toLowerCase().includes(q) || p.address?.toLowerCase().includes(q) || p.city?.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />

      <div className="pt-16 flex flex-col lg:flex-row h-screen">
        {/* Sidebar */}
        <div className="lg:w-[40%] flex flex-col border-r border-border overflow-hidden">
          {/* Search & Filter bar */}
          <div className="p-4 border-b border-border glass">
            <div className="relative mb-3">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by city, address, title..."
                value={filters.search}
                onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
                className="w-full bg-secondary text-sm pl-9 pr-4 py-2.5 rounded border border-border focus:border-gold outline-none placeholder:text-muted-foreground text-foreground"
              />
            </div>

            <div className="flex gap-2 items-center">
              <div className="flex gap-1 flex-1 overflow-x-auto">
                {PROPERTY_TYPES.map(t => (
                  <button
                    key={t}
                    onClick={() => setFilters(f => ({ ...f, type: t }))}
                    className={`text-xs px-3 py-1.5 rounded whitespace-nowrap transition-colors ${
                      filters.type === t ? 'bg-gold text-obsidian font-medium' : 'bg-secondary text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-2 rounded transition-colors ${showFilters ? 'bg-gold text-obsidian' : 'bg-secondary text-muted-foreground'}`}
              >
                <SlidersHorizontal size={14} />
              </button>
            </div>

            {showFilters && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={filters.minPrice}
                  onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                  className="bg-secondary text-sm px-3 py-2 rounded border border-border focus:border-gold outline-none text-foreground placeholder:text-muted-foreground"
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={filters.maxPrice}
                  onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                  className="bg-secondary text-sm px-3 py-2 rounded border border-border focus:border-gold outline-none text-foreground placeholder:text-muted-foreground"
                />
                <select
                  value={filters.priceType}
                  onChange={e => setFilters(f => ({ ...f, priceType: e.target.value }))}
                  className="col-span-2 bg-secondary text-sm px-3 py-2 rounded border border-border focus:border-gold outline-none text-foreground"
                >
                  {PRICE_TYPES.map(t => (
                    <option key={t} value={t}>{t === 'all' ? 'All Transaction Types' : t.charAt(0).toUpperCase() + t.slice(1)}</option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Results count */}
          <div className="px-4 py-2 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              <span className="text-gold font-medium">{filtered.length}</span> properties found
            </p>
            {selectedProperty && (
              <button onClick={() => setSelectedProperty(null)} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                <X size={11} /> Clear selection
              </button>
            )}
          </div>

          {/* Property list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="bg-onyx rounded-lg h-52 animate-pulse border border-border" />
              ))
            ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <MapPin size={32} className="text-gold/30 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No properties match your search</p>
              </div>
            ) : (
              filtered.map(p => (
                <div
                  key={p.id}
                  className={`transition-all duration-200 ${selectedProperty?.id === p.id ? 'ring-1 ring-gold rounded-lg' : ''}`}
                  onClick={() => { setSelectedProperty(p); if (p.latitude && p.longitude) setMapCenter([p.latitude, p.longitude]); }}
                >
                  <PropertyCard property={p} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Map */}
        <div className="lg:w-[60%] h-64 lg:h-full">
          <MapContainer
            center={mapCenter}
            zoom={12}
            style={{ height: '100%', width: '100%' }}
            className="z-0"
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            />
            <MapController center={mapCenter} />
            {filtered.map(p => (
              p.latitude && p.longitude ? (
                <Marker
                  key={p.id}
                  position={[p.latitude, p.longitude]}
                  icon={goldIcon}
                  eventHandlers={{ click: () => { setSelectedProperty(p); setMapCenter([p.latitude, p.longitude]); } }}
                >
                  <Popup className="dark-popup">
                    <div className="bg-onyx p-3 rounded text-white min-w-48">
                      <p className="font-medium text-sm mb-1">{p.title}</p>
                      <p className="text-xs text-gold">${p.price?.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{p.address}</p>
                    </div>
                  </Popup>
                </Marker>
              ) : null
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}