import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Car,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  RotateCcw,
  X,
} from 'lucide-react';
import { useShowroom } from '../../context/ShowroomContext';
import ConfirmDialog from './ConfirmDialog';

export default function AdminLayout() {
  const { adminUser, logoutAdmin, resetDemoData, vehicles, inquiries } = useShowroom();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/cars', label: 'Car Inventory', icon: Car, badge: vehicles.length },
    {
      to: '/admin/inquiries',
      label: 'Inquiries',
      icon: MessageSquare,
      badge: newInquiriesCount > 0 ? newInquiriesCount : null,
      highlightBadge: newInquiriesCount > 0,
    },
  ];

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#121216] p-5">
      <div>
        {/* Brand */}
        <Link to="/admin" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-2 py-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#08080A]">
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
            <span className="block font-[var(--font-display)] text-xl font-semibold tracking-[0.2em] text-[#F5F5F2]">
              AURELIA
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.34em] text-[#C9A45C]">
              Admin Atelier
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="mt-8 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                    isActive
                      ? 'border border-[#C9A45C]/40 bg-[#C9A45C]/15 text-[#E2C785]'
                      : 'border border-transparent text-[#A3A3AD] hover:bg-[#1B1B22] hover:text-[#F5F5F2]'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-[#C9A45C]" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      item.highlightBadge
                        ? 'bg-[#C9A45C] text-[#08080A]'
                        : 'bg-[#08080A] text-[#A3A3AD]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Controls */}
      <div className="space-y-2 border-t border-[#272730] pt-5">
        <Link
          to="/"
          className="flex items-center justify-between rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-xs font-medium text-[#F5F5F2] transition hover:border-[#C9A45C]/50 hover:text-[#E2C785]"
        >
          <span>Public Showroom</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#C9A45C]" />
        </Link>

        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="flex w-full items-center gap-2.5 rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-xs font-medium text-[#A3A3AD] transition hover:border-[#C9A45C]/50 hover:text-[#E2C785]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#C9A45C]" />
          <span>Reset Demo Data</span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-500/5 px-3.5 py-2.5 text-xs font-medium text-red-300 transition hover:bg-red-500/15"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>

        <div className="pt-2 text-[11px] text-[#A3A3AD]">
          <p className="truncate font-medium text-[#F5F5F2]">{adminUser?.name}</p>
          <p className="truncate text-[10px] uppercase tracking-[0.16em] text-[#C9A45C]">
            {adminUser?.role}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#08080A] text-[#F5F5F2]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 border-r border-[#272730] lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-72 border-r border-[#272730]"
            >
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setMobileOpen(false)}
                className="absolute right-3 top-4 rounded-full border border-[#272730] bg-[#08080A] p-1.5 text-[#A3A3AD]"
              >
                <X className="h-4 w-4" />
              </button>
              {SidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#272730] bg-[#08080A]/90 px-4 py-3.5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#272730] bg-[#121216] text-[#F5F5F2] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C9A45C]">
                Showroom Operations
              </p>
              <p className="text-xs text-[#A3A3AD]">
                LocalStorage Synchronized · {vehicles.length} Vehicles · {inquiries.length} Inquiries
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/inventory"
              className="hidden rounded-full border border-[#272730] bg-[#121216] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#E2C785] sm:inline-flex"
            >
              View Live Inventory
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#272730] bg-[#121216] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A3A3AD] transition hover:border-red-500/40 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset Demo Data?"
        message="This will restore all sample vehicles, demo inquiries, and default favorites in localStorage. Any custom edits or added cars will be replaced."
        confirmLabel="Restore Demo Data"
        variant="warning"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setConfirmResetOpen(false);
        }}
      />
    </div>
  );
}
