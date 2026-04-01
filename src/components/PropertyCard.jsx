import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize2, Eye } from 'lucide-react';

const TYPE_LABELS = {
  residential: 'Residential',
  airbnb: 'Short-Stay',
  land: 'Land',
  commercial: 'Commercial',
  industrial: 'Industrial',
};

const PRICE_LABELS = {
  sale: 'For Sale',
  rent: '/mo',
  lease: '/lease',
  nightly: '/night',
};

export default function PropertyCard({ property }) {
  const image = property.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80';

  const formatPrice = (price) => {
    if (price >= 1000000) return `$${(price / 1000000).toFixed(1)}M`;
    if (price >= 1000) return `$${(price / 1000).toFixed(0)}K`;
    return `$${price.toLocaleString()}`;
  };

  return (
    <Link to={`/property/${property.id}`} className="block">
      <div className="property-card group rounded-lg overflow-hidden bg-onyx border border-border hover:border-gold/30 transition-all duration-300">
        <div className="relative overflow-hidden h-52">
          <img
            src={image}
            alt={property.title}
            className="property-image w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />

          {/* Type badge */}
          <div className="absolute top-3 left-3">
            <span className="glass-light text-xs px-2 py-1 rounded text-gold font-medium">
              {TYPE_LABELS[property.property_type]}
            </span>
          </div>

          {/* Status */}
          {property.status !== 'active' && (
            <div className="absolute top-3 right-3">
              <span className="bg-destructive/80 text-white text-xs px-2 py-1 rounded uppercase font-medium">
                {property.status}
              </span>
            </div>
          )}

          {/* Quick view overlay */}
          <div className="quick-view absolute inset-0 flex items-center justify-center">
            <div className="glass px-4 py-2 rounded-full flex items-center gap-2 text-xs text-foreground">
              <Eye size={12} className="text-gold" />
              Quick View
            </div>
          </div>

          {/* Price */}
          <div className="absolute bottom-3 left-3">
            <span className="font-display text-2xl font-light text-white">
              {formatPrice(property.price)}
              <span className="text-sm font-inter ml-1 text-muted-foreground">
                {PRICE_LABELS[property.price_type]}
              </span>
            </span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-medium text-foreground text-sm line-clamp-1 mb-1">{property.title}</h3>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
            <MapPin size={10} className="text-gold flex-shrink-0" />
            <span className="line-clamp-1">{property.address}</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bed size={11} className="text-gold-amber" /> {property.bedrooms} bd
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bath size={11} className="text-gold-amber" /> {property.bathrooms} ba
              </span>
            )}
            {property.area_sqm > 0 && (
              <span className="flex items-center gap-1">
                <Maximize2 size={11} className="text-gold-amber" /> {property.area_sqm} m²
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}