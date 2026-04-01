import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, MessageSquare, LayoutDashboard, PlusCircle } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
// import { base44 } from '@/api/base44Client';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { label: 'Explore', href: '/explore', icon: MapPin },
    { label: 'Messages', href: '/messages', icon: MessageSquare },
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'List Property', href: '/list-property', icon: PlusCircle },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-sm gold-gradient flex items-center justify-center">
              <MapPin size={14} className="text-obsidian" />
            </div>
            <span className="font-semibold tracking-tight text-foreground">
              PRAEDEX <span className="gold-text font-light">HOLDING</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                to={href}
                className={`text-sm transition-colors duration-200 ${
                  location.pathname === href ? 'gold-text' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:block text-xs text-muted-foreground">{user?.full_name}</span>
            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors"
            >
              <Menu size={20} />
            </button>
            <button
              onClick={() => logout()}
              className="hidden md:block text-xs text-muted-foreground hover:gold-text transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-obsidian/60 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            className="w-72 glass h-full flex flex-col p-8"
            style={{ transform: 'none' }}
          >
            <div className="flex justify-between items-center mb-10">
              <span className="font-semibold gold-text text-sm tracking-widest uppercase">Menu</span>
              <button onClick={() => setDrawerOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  to={href}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 text-foreground hover:gold-text transition-colors"
                >
                  <Icon size={16} className="text-gold" />
                  <span className="text-sm">{label}</span>
                </Link>
              ))}
            </div>
            <div className="mt-auto">
              <p className="text-xs text-muted-foreground mb-2">{user?.email}</p>
              <button
                onClick={() => logout()}
                className="text-xs text-muted-foreground hover:text-destructive transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}