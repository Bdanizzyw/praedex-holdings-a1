import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-sm gold-gradient flex items-center justify-center">
                <MapPin size={12} className="text-obsidian" />
              </div>
              <span className="text-xs font-semibold tracking-widest uppercase text-foreground">Praedex</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Precision real estate discovery powered by location intelligence.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-foreground mb-4">Explore</p>
            <div className="flex flex-col gap-2">
              {['Residential', 'Commercial', 'Land', 'Short-Stay', 'Industrial'].map(t => (
                <Link key={t} to="/explore" className="text-xs text-muted-foreground hover:text-gold transition-colors">{t}</Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-foreground mb-4">Platform</p>
            <div className="flex flex-col gap-2">
              {['List a Property', 'Agent Dashboard', 'Pricing', 'API'].map(t => (
                <Link key={t} to="/" className="text-xs text-muted-foreground hover:text-gold transition-colors">{t}</Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-foreground mb-4">Payments</p>
            <div className="flex flex-col gap-2">
              {['Flutterwave', 'Paystack', 'Lotus Bank'].map(p => (
                <span key={p} className="text-xs text-muted-foreground">{p}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-rule pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Praedex Holding. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built on location intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
}