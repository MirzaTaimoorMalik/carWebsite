import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Heart, MessageCircle, Trash2 } from 'lucide-react';
import { formatPrice } from '../data/vehicles';
import { useShowroom } from '../context/ShowroomContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SectionHeading from '../components/SectionHeading';
import VehicleCard from '../components/VehicleCard';

export default function Favorites() {
  const { vehicles, favorites, clearFavorites, openInquiry } = useShowroom();

  const savedVehicles = vehicles.filter((v) => favorites.includes(v.id));
  const totalPortfolioValue = savedVehicles.reduce((sum, car) => sum + car.price, 0);

  return (
    <div className="min-h-screen bg-[#08080A] pb-24 pt-32 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#272730] pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Personal Shortlist"
            title="Saved"
            accent="Collection"
            description="Your curated garage of preferred motorcars. Share or request a private multi-vehicle viewing at any time."
          />

          {savedVehicles.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-[#272730] bg-[#121216] px-5 py-2.5 text-xs text-[#A3A3AD]">
                Portfolio Value:{' '}
                <strong className="text-[#E2C785]">{formatPrice(totalPortfolioValue)}</strong>
              </div>
              <button
                type="button"
                onClick={() => openInquiry(savedVehicles[0])}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition hover:bg-[#E2C785]"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Inquire Shortlist</span>
              </button>
              <a
                href={buildWhatsAppUrl({ vehiclesList: savedVehicles })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Shortlist</span>
              </a>
              <button
                type="button"
                onClick={clearFavorites}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#272730] bg-[#121216] px-4 py-2.5 text-xs font-medium text-[#A3A3AD] transition hover:border-red-500/50 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>
          )}
        </div>

        {savedVehicles.length > 0 ? (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {savedVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        ) : (
          <div className="mt-16 rounded-3xl border border-[#272730] bg-[#121216] px-6 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A45C]/35 bg-[#C9A45C]/10 text-[#C9A45C]">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
              Your Shortlist Is Empty
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#A3A3AD]">
              Explore our showroom floor and tap the heart icon on any vehicle to curate your
              personal garage shortlist.
            </p>
            <Link
              to="/inventory"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
            >
              <span>Explore Inventory</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
