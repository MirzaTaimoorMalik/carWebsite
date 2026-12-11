import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { locations } from '../data/showroom';
import { useShowroom } from '../context/ShowroomContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addToast } = useShowroom();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      addToast({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please enter a valid email address for allocation updates.',
      });
      return;
    }
    setSubscribed(true);
    setEmail('');
    addToast({
      type: 'success',
      title: 'Allocation Dispatch Joined',
      message: 'You will receive early notifications for newly curated motorcars.',
    });
  };

  return (
    <footer className="border-t border-[#272730] bg-[#08080A] text-[#A3A3AD]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#121216]">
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

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A3A3AD]">
              Curators of the world’s finest grand tourers, bespoke allocations, and collector-grade
              performance motorcars across Beverly Hills, Manhattan, and Miami.
            </p>

            {/* Private Dispatch Newsletter */}
            <div className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5F5F2]">
                Private Allocation Dispatch
              </p>
              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/10 px-4 py-2 text-xs text-[#E2C785]">
                  <Check className="h-4 w-4" />
                  <span>You are on the private allocation list.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex max-w-sm items-center gap-2">
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3AD]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-full border border-[#272730] bg-[#121216] py-2.5 pl-10 pr-4 text-xs text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition focus:border-[#C9A45C]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#08080A] transition hover:bg-[#E2C785]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-3">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5F5F2]">
                Showroom
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Vehicle Inventory', to: '/inventory' },
                  { label: 'Saved Favorites', to: '/favorites' },
                  { label: 'About Our Atelier', to: '/about' },
                  { label: 'Private Contact', to: '/contact' },
                  { label: 'Admin Portal', to: '/admin/login' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center gap-1 transition hover:text-[#C9A45C]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-50" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5F5F2]">
                Marques
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                {['Porsche', 'Mercedes-Benz', 'BMW', 'Ferrari', 'Rolls-Royce', 'Lamborghini'].map(
                  (brand) => (
                    <li key={brand}>
                      <Link
                        to={`/inventory?brand=${encodeURIComponent(brand)}`}
                        className="transition hover:text-[#C9A45C]"
                      >
                        {brand}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Gallery Locations */}
          <div className="lg:col-span-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5F5F2]">
              Private Galleries
            </h4>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {locations.map((loc) => (
                <div
                  key={loc.city}
                  className="rounded-xl border border-[#272730] bg-[#121216]/70 p-4 transition hover:border-[#C9A45C]/40"
                >
                  <p className="font-[var(--font-display)] text-lg font-medium text-[#F5F5F2]">
                    {loc.city}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A45C]">
                    {loc.label}
                  </p>
                  <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A45C]" />
                    <span>{loc.address}</span>
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F5F5F2]">
                    <Phone className="h-3 w-3 text-[#C9A45C]" />
                    <span>{loc.phone}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#272730] pt-8 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Aurelia Motors Atelier LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="transition hover:text-[#F5F5F2]">
              Provenance Guarantee
            </Link>
            <Link to="/contact" className="transition hover:text-[#F5F5F2]">
              Concierge Terms
            </Link>
            <Link to="/admin/login" className="transition hover:text-[#C9A45C]">
              Admin Portal
            </Link>
            <span className="text-[#C9A45C]">By Private Appointment</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#272730] bg-[#121216] px-3 py-1.5 text-[11px] font-medium text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#C9A45C]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
