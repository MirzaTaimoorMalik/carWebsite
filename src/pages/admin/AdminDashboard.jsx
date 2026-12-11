import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Car,
  CheckCircle2,
  MessageSquare,
  Plus,
  Sparkles,
  Tag,
} from 'lucide-react';
import { formatPrice } from '../../data/vehicles';
import { useShowroom } from '../../context/ShowroomContext';

const statusColors = {
  New: 'border-[#C9A45C]/50 bg-[#C9A45C]/15 text-[#E2C785]',
  'In Review': 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  Scheduled: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Completed: 'border-[#272730] bg-[#1B1B22] text-[#A3A3AD]',
};

export default function AdminDashboard() {
  const { vehicles, inquiries } = useShowroom();

  const totalCars = vehicles.length;
  const availableCars = vehicles.filter((v) => v.status !== 'Sold').length;
  const soldCars = vehicles.filter((v) => v.status === 'Sold').length;
  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter((i) => i.status === 'New').length;
  const featuredCount = vehicles.filter((v) => v.featured).length;
  const totalValuation = vehicles
    .filter((v) => v.status !== 'Sold')
    .reduce((sum, v) => sum + Number(v.price || 0), 0);

  const recentInquiries = inquiries.slice(0, 5);
  const overviewVehicles = vehicles.slice(0, 6);

  const stats = [
    {
      label: 'Total Cars',
      value: totalCars,
      sub: `${featuredCount} Featured on Home`,
      icon: Car,
      accent: 'text-[#E2C785]',
    },
    {
      label: 'Available Cars',
      value: availableCars,
      sub: `${formatPrice(totalValuation)} Active Floor`,
      icon: CheckCircle2,
      accent: 'text-emerald-400',
    },
    {
      label: 'Sold Cars',
      value: soldCars,
      sub: totalCars ? `${Math.round((soldCars / totalCars) * 100)}% Sell-Through` : '0% Sell-Through',
      icon: Tag,
      accent: 'text-[#C9A45C]',
    },
    {
      label: 'Total Inquiries',
      value: totalInquiries,
      sub: `${newInquiries} Awaiting Response`,
      icon: MessageSquare,
      accent: 'text-sky-300',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
            Executive Overview
          </p>
          <h1 className="mt-1 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2] sm:text-4xl">
            Showroom Command Center
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/inquiries"
            className="inline-flex items-center gap-2 rounded-full border border-[#272730] bg-[#121216] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#E2C785]"
          >
            <MessageSquare className="h-3.5 w-3.5 text-[#C9A45C]" />
            <span>Manage Inquiries</span>
          </Link>
          <Link
            to="/admin/cars?new=1"
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition hover:bg-[#E2C785]"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Car</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-[#272730] bg-[#121216] p-6 transition hover:border-[#C9A45C]/45"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3A3AD]">
                  {stat.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#272730] bg-[#08080A]">
                  <Icon className={`h-4 w-4 ${stat.accent}`} />
                </div>
              </div>
              <p className="mt-4 font-[var(--font-display)] text-4xl font-medium text-[#F5F5F2]">
                {stat.value}
              </p>
              <p className="mt-2 text-xs text-[#A3A3AD]">{stat.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Two Column Overview: Recent Inquiries + Inventory Overview */}
      <div className="grid gap-8 xl:grid-cols-12">
        {/* Recent Inquiries */}
        <div className="rounded-2xl border border-[#272730] bg-[#121216] p-6 xl:col-span-6">
          <div className="flex items-center justify-between border-b border-[#272730] pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C9A45C]">
                Client Desk
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                Recent Inquiries
              </h2>
            </div>
            <Link
              to="/admin/inquiries"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A45C] hover:text-[#E2C785]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentInquiries.length > 0 ? (
            <div className="mt-4 divide-y divide-[#272730]">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#F5F5F2]">{inq.name}</p>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          statusColors[inq.status] || statusColors.New
                        }`}
                      >
                        {inq.status || 'New'}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#C9A45C]">{inq.selectedCar}</p>
                    <p className="mt-1 line-clamp-1 text-xs text-[#A3A3AD]">{inq.message}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#A3A3AD]">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-[#A3A3AD]">
              No customer inquiries recorded yet.
            </div>
          )}
        </div>

        {/* Inventory Overview */}
        <div className="rounded-2xl border border-[#272730] bg-[#121216] p-6 xl:col-span-6">
          <div className="flex items-center justify-between border-b border-[#272730] pb-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C9A45C]">
                Floor Allocation
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                Inventory Overview
              </h2>
            </div>
            <Link
              to="/admin/cars"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C9A45C] hover:text-[#E2C785]"
            >
              <span>Manage Fleet</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-[#272730]">
            {overviewVehicles.map((car) => (
              <div key={car.id} className="flex items-center justify-between gap-4 py-3.5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="h-12 w-18 shrink-0 rounded-lg border border-[#272730] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-[#F5F5F2]">
                        {car.year} {car.brand} {car.model}
                      </p>
                      {car.featured && (
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" title="Featured" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#A3A3AD]">
                      {car.location} · {car.mileage}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold text-[#E2C785]">{formatPrice(car.price)}</p>
                  <span
                    className={`mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      car.status === 'Sold' ? 'text-red-300' : 'text-emerald-400'
                    }`}
                  >
                    <BadgeCheck className="h-3 w-3" />
                    {car.status || 'Available'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
