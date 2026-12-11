import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X, Calendar, ArrowRight } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { favorites, openInquiry } = useShowroom();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#272730]/90 bg-[#08080A]/85 py-3.5 backdrop-blur-xl'
          : 'bg-gradient-to-b from-[#08080A]/90 via-[#08080A]/45 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Crest */}
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#121216] transition-colors duration-300 group-hover:border-[#C9A45C]">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5 text-[#C9A45C]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M16 4L27 25H5L16 4Z" />
              <path d="M11 19H21" />
            </svg>
          </div>
          <div className="leading-none">
            <span className="block font-[var(--font-display)] text-xl font-semibold tracking-[0.22em] text-[#F5F5F2]">
              AURELIA
            </span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.42em] text-[#C9A45C]">
              Motors Atelier
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                  isActive ? 'text-[#C9A45C]' : 'text-[#F5F5F2]/80 hover:text-[#F5F5F2]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#C9A45C]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/favorites"
            aria-label="Saved Favorites"
            className="relative flex h-10 items-center gap-2 rounded-full border border-[#272730] bg-[#121216]/90 px-4 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F5F2] transition hover:border-[#C9A45C]/60 hover:text-[#C9A45C]"
          >
            <Heart
              className={`h-4 w-4 ${favorites.length > 0 ? 'fill-[#C9A45C] text-[#C9A45C]' : ''}`}
            />
            <span>Saved</span>
            {favorites.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C9A45C] px-1.5 text-[10px] font-bold text-[#08080A]">
                {favorites.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => openInquiry(null)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#C9A45C] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition-all duration-300 hover:bg-[#E2C785]"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Private Viewing</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/favorites"
            aria-label="Saved Favorites"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#272730] bg-[#121216] text-[#F5F5F2]"
          >
            <Heart
              className={`h-4 w-4 ${favorites.length > 0 ? 'fill-[#C9A45C] text-[#C9A45C]' : ''}`}
            />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9A45C] px-1 text-[9px] font-bold text-[#08080A]">
                {favorites.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#272730] bg-[#121216] text-[#F5F5F2]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#272730] bg-[#08080A]/98 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.2em] transition ${
                      isActive
                        ? 'bg-[#121216] text-[#C9A45C]'
                        : 'text-[#F5F5F2]/85 hover:bg-[#121216]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.2em] transition ${
                    isActive
                      ? 'bg-[#121216] text-[#C9A45C]'
                      : 'text-[#F5F5F2]/85 hover:bg-[#121216]'
                  }`
                }
              >
                <span>Favorites ({favorites.length})</span>
                <Heart className="h-4 w-4 text-[#C9A45C]" />
              </NavLink>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openInquiry(null);
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A]"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Private Viewing</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
