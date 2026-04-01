import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import Navbar from '../components/Navbar';
import { Upload, MapPin, Plus, X, CheckCircle } from 'lucide-react';

const STEPS = ['Basic Info', 'Location', 'Details', 'Images', 'Review'];

const PROPERTY_TYPES = ['residential', 'airbnb', 'land', 'commercial', 'industrial'];
const PRICE_TYPES = ['sale', 'rent', 'lease', 'nightly'];
const AMENITY_OPTIONS = ['Swimming Pool', 'Gym', 'Parking', 'Security', 'Generator', 'Internet', 'Air Conditioning', 'Garden', 'Elevator', 'Concierge'];

export default function ListProperty() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [imageUrls, setImageUrls] = useState(['']);
  const [uploadingIdx, setUploadingIdx] = useState(null);

  const [form, setForm] = useState({
    title: '', description: '', price: '', price_type: 'sale',
    property_type: 'residential', address: '', city: '', country: '',
    latitude: '', longitude: '', bedrooms: '', bathrooms: '',
    area_sqm: '', amenities: [], agent_name: user?.full_name || '',
    agent_email: user?.email || '', agent_phone: '', agent_company: '',
  });

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(pos => {
      set('latitude', pos.coords.latitude.toFixed(6));
      set('longitude', pos.coords.longitude.toFixed(6));
    });
  };

  const toggleAmenity = (a) => {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a],
    }));
  };

  const handleImageUpload = async (file, idx) => {
    setUploadingIdx(idx);
    // Mock upload
    const mockUrl = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80';
    const updated = [...imageUrls];
    updated[idx] = mockUrl;
    setImageUrls(updated);
    setUploadingIdx(null);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    // Mock submit
    console.log('Mock property created:', form);
    setSubmitting(false);
    setDone(true);
  };

  if (done) return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={28} className="text-gold" />
        </div>
        <h2 className="text-2xl font-light text-foreground mb-2">Listing Published</h2>
        <p className="text-muted-foreground text-sm mb-6">Your property is now live on Praedex.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 bg-gold text-obsidian rounded font-medium text-sm">Go to Dashboard</button>
          <button onClick={() => { setDone(false); setStep(0); setForm({ title: '', description: '', price: '', price_type: 'sale', property_type: 'residential', address: '', city: '', country: '', latitude: '', longitude: '', bedrooms: '', bathrooms: '', area_sqm: '', amenities: [], agent_name: user?.full_name || '', agent_email: user?.email || '', agent_phone: '', agent_company: '' }); setImageUrls(['']); }} className="px-6 py-2.5 border border-border text-foreground rounded text-sm">List Another</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <div className="pt-16 max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <p className="text-xs text-gold tracking-widest uppercase mb-1">New Listing</p>
          <h1 className="text-2xl font-light text-foreground">List Your Property</h1>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-0.5 rounded-full mb-1 transition-all ${i <= step ? 'bg-gold' : 'bg-border'}`} />
              <p className={`text-xs ${i === step ? 'text-gold' : 'text-muted-foreground'} hidden sm:block`}>{s}</p>
            </div>
          ))}
        </div>

        <div className="bg-onyx border border-border rounded-xl p-6">

          {/* Step 0: Basic */}
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-base font-medium text-foreground mb-4">Basic Information</h2>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Property Title *</label>
                <input value={form.title} onChange={e => set('title', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none"
                  placeholder="e.g. Luxury 3-Bedroom Apartment in Lekki" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Description</label>
                <textarea rows={4} value={form.description} onChange={e => set('description', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none resize-none"
                  placeholder="Describe the property..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Property Type *</label>
                  <select value={form.property_type} onChange={e => set('property_type', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none">
                    {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Transaction *</label>
                  <select value={form.price_type} onChange={e => set('price_type', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none">
                    {PRICE_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Price (USD) *</label>
                <input type="number" value={form.price} onChange={e => set('price', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none"
                  placeholder="0" />
              </div>
            </div>
          )}

          {/* Step 1: Location */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-base font-medium text-foreground mb-4">Location</h2>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Street Address *</label>
                <input value={form.address} onChange={e => set('address', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none"
                  placeholder="123 Victoria Island..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">City</label>
                  <input value={form.city} onChange={e => set('city', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="Lagos" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Country</label>
                  <input value={form.country} onChange={e => set('country', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="Nigeria" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Latitude *</label>
                  <input type="number" step="any" value={form.latitude} onChange={e => set('latitude', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="6.4281" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Longitude *</label>
                  <input type="number" step="any" value={form.longitude} onChange={e => set('longitude', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="3.4219" />
                </div>
              </div>
              <button onClick={detectLocation} className="flex items-center gap-2 text-xs text-gold hover:text-gold-amber transition-colors">
                <MapPin size={13} /> Auto-detect my location
              </button>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-base font-medium text-foreground mb-4">Property Details</h2>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Bedrooms</label>
                  <input type="number" value={form.bedrooms} onChange={e => set('bedrooms', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="0" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Bathrooms</label>
                  <input type="number" value={form.bathrooms} onChange={e => set('bathrooms', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="0" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Area (m²)</label>
                  <input type="number" value={form.area_sqm} onChange={e => set('area_sqm', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="0" />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {AMENITY_OPTIONS.map(a => (
                    <button key={a} onClick={() => toggleAmenity(a)}
                      className={`text-xs px-3 py-1.5 rounded border transition-colors ${form.amenities.includes(a) ? 'bg-gold text-obsidian border-gold' : 'bg-secondary border-border text-muted-foreground hover:text-foreground'}`}>
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Agent Name</label>
                <input value={form.agent_name} onChange={e => set('agent_name', e.target.value)}
                  className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Agent Phone</label>
                  <input value={form.agent_phone} onChange={e => set('agent_phone', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="+234..." />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Company</label>
                  <input value={form.agent_company} onChange={e => set('agent_company', e.target.value)}
                    className="w-full bg-secondary border border-border rounded px-3 py-2.5 text-sm text-foreground focus:border-gold outline-none" placeholder="Praedex Holdings..." />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Images */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-base font-medium text-foreground mb-4">Property Images</h2>
              {imageUrls.map((url, idx) => (
                <div key={idx} className="flex gap-3 items-center">
                  <div className="flex-1">
                    <label className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg h-24 cursor-pointer transition-colors ${url ? 'border-gold/40' : 'border-border hover:border-gold/30'}`}>
                      {uploadingIdx === idx ? (
                        <div className="w-5 h-5 rounded-full border-2 border-gold border-t-transparent animate-spin" />
                      ) : url ? (
                        <img src={url} className="h-full w-full object-cover rounded-lg" alt="" />
                      ) : (
                        <>
                          <Upload size={18} className="text-muted-foreground mb-1" />
                          <span className="text-xs text-muted-foreground">Upload image</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="hidden"
                        onChange={e => e.target.files[0] && handleImageUpload(e.target.files[0], idx)} />
                    </label>
                  </div>
                  {imageUrls.length > 1 && (
                    <button onClick={() => setImageUrls(u => u.filter((_, i) => i !== idx))} className="text-muted-foreground hover:text-destructive">
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button onClick={() => setImageUrls(u => [...u, ''])} className="flex items-center gap-2 text-xs text-gold hover:text-gold-amber transition-colors">
                <Plus size={13} /> Add another image
              </button>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-base font-medium text-foreground mb-4">Review & Publish</h2>
              <div className="space-y-3 text-sm">
                {[
                  ['Title', form.title],
                  ['Type', `${form.property_type} — ${form.price_type}`],
                  ['Price', `$${Number(form.price).toLocaleString()}`],
                  ['Location', `${form.address}, ${form.city}, ${form.country}`],
                  ['Coordinates', `${form.latitude}, ${form.longitude}`],
                  ['Specs', `${form.bedrooms} bd · ${form.bathrooms} ba · ${form.area_sqm} m²`],
                  ['Agent', `${form.agent_name} · ${form.agent_phone}`],
                  ['Images', `${imageUrls.filter(Boolean).length} uploaded`],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="text-foreground text-right max-w-[60%]">{val || '—'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6 pt-4 border-t border-border">
            <button
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
            >
              ← Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={step === 0 && (!form.title || !form.price)}
                className="px-6 py-2 bg-gold text-obsidian font-medium rounded text-sm hover:bg-gold-amber transition-colors disabled:opacity-50"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-6 py-2 bg-gold text-obsidian font-semibold rounded text-sm hover:bg-gold-amber transition-colors disabled:opacity-50"
              >
                {submitting ? 'Publishing...' : 'Publish Listing'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}