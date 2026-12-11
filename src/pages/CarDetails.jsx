import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { formatPrice } from '../data/vehicles';
import { useShowroom } from '../context/ShowroomContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SectionHeading from '../components/SectionHeading';
import VehicleCard from '../components/VehicleCard';

export default function CarDetails() {
  const { id } = useParams();
  const { vehicles, isFavorite, toggleFavorite, openInquiry } = useShowroom();

  const vehicle = useMemo(() => vehicles.find((v) => v.id === id), [vehicles, id]);
  const [activeIndex, setActiveIndex] = useState(0);

  const gallery = useMemo(
    () => (vehicle?.gallery?.length ? vehicle.gallery : vehicle ? [vehicle.image] : []),
    [vehicle]
  );

  const prevSlide = useCallback(
    () => setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1)),
    [gallery.length]
  );
  const nextSlide = useCallback(
    () => setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1)),
    [gallery.length]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [id]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prevSlide, nextSlide]);

  if (!vehicle) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#08080A] px-4 pt-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
          Archive Notice
        </p>
        <h1 className="mt-3 font-[var(--font-display)] text-4xl font-medium text-[#F5F5F2]">
          Motorcar Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#A3A3AD]">
          This allocation may have been privately placed or moved to our collector archive.
        </p>
        <Link
          to="/inventory"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Inventory</span>
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(vehicle.id);
  const relatedVehicles = vehicles
    .filter((v) => v.id !== vehicle.id)
    .sort((a, b) => {
      const aScore = (a.brand === vehicle.brand ? 2 : 0) + (a.category === vehicle.category ? 1 : 0);
      const bScore = (b.brand === vehicle.brand ? 2 : 0) + (b.category === vehicle.category ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  const specs = [
    { label: 'Powertrain', value: vehicle.powertrain },
    { label: 'Horsepower', value: vehicle.horsepower },
    { label: 'Peak Torque', value: vehicle.torque },
    { label: '0–60 mph', value: vehicle.acceleration },
    { label: 'Top Track Speed', value: vehicle.topSpeed },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Drivetrain', value: vehicle.drivetrain },
    { label: 'Fuel Architecture', value: vehicle.fuelType },
    { label: 'Exterior Finish', value: vehicle.exteriorColor },
    { label: 'Interior Bespoke Trim', value: vehicle.interiorColor },
    { label: 'Current Mileage', value: vehicle.mileage },
    { label: 'Chassis / VIN', value: vehicle.vin },
  ];

  return (
    <div className="min-h-screen bg-[#08080A] pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <Link
            to="/inventory"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A3A3AD] transition hover:text-[#C9A45C]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Inventory</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-[#A3A3AD]">
            <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" />
            <span>Housed at {vehicle.location}</span>
          </div>
        </div>

        {/* Main Gallery + Acquisition Card */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Interactive Image Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#272730] bg-[#121216]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={gallery[activeIndex]}
                  src={gallery[activeIndex]}
                  alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model} view ${activeIndex + 1}`}
                  initial={{ opacity: 0.35, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.4 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              <span className="absolute left-4 top-4 rounded-full border border-[#C9A45C]/40 bg-[#08080A]/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E2C785] backdrop-blur-md">
                {vehicle.badge}
              </span>

              <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#08080A]/80 px-3 py-1 text-[11px] font-medium text-[#F5F5F2] backdrop-blur-md">
                {activeIndex + 1} / {gallery.length}
              </span>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/75 text-[#F5F5F2] backdrop-blur-md transition hover:border-[#C9A45C] hover:text-[#C9A45C]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#08080A]/75 text-[#F5F5F2] backdrop-blur-md transition hover:border-[#C9A45C] hover:text-[#C9A45C]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-[16/10] overflow-hidden rounded-xl border transition ${
                    activeIndex === idx
                      ? 'border-[#C9A45C] ring-2 ring-[#C9A45C]/30'
                      : 'border-[#272730] opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`Thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Summary & Inquiry CTA */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-[#272730] bg-[#121216] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C9A45C]">
                <span>{vehicle.brand}</span>
                <span className="text-[#A3A3AD]">
                  {vehicle.year} · {vehicle.category}
                </span>
              </div>

              <h1 className="mt-2 font-[var(--font-display)] text-4xl font-medium leading-tight text-[#F5F5F2]">
                {vehicle.model}
              </h1>

              <div className="mt-5 flex items-baseline justify-between border-y border-[#272730] py-4">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3A3AD]">
                    Acquisition Price
                  </span>
                  <span className="mt-1 block text-3xl font-semibold tracking-tight text-[#E2C785]">
                    {formatPrice(vehicle.price)}
                  </span>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                    vehicle.status === 'Sold'
                      ? 'border-red-500/40 bg-red-500/15 text-red-300'
                      : 'border-[#C9A45C]/30 bg-[#C9A45C]/10 text-[#E2C785]'
                  }`}
                >
                  {vehicle.status === 'Sold' ? 'Sold' : 'Available Now'}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#A3A3AD]">{vehicle.description}</p>

              {/* Quick Telemetry Pills */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-[#272730] bg-[#08080A] p-3">
                  <Zap className="h-4 w-4 text-[#C9A45C]" />
                  <p className="mt-2 text-sm font-semibold text-[#F5F5F2]">{vehicle.horsepower}</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#A3A3AD]">Power</p>
                </div>
                <div className="rounded-xl border border-[#272730] bg-[#08080A] p-3">
                  <Sparkles className="h-4 w-4 text-[#C9A45C]" />
                  <p className="mt-2 text-sm font-semibold text-[#F5F5F2]">
                    {vehicle.acceleration.split(' ')[0]}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-[#A3A3AD]">0–60 mph</p>
                </div>
                <div className="rounded-xl border border-[#272730] bg-[#08080A] p-3">
                  <Gauge className="h-4 w-4 text-[#C9A45C]" />
                  <p className="mt-2 text-sm font-semibold text-[#F5F5F2]">{vehicle.mileage}</p>
                  <p className="text-[10px] uppercase tracking-wider text-[#A3A3AD]">Odometer</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openInquiry(vehicle)}
                    className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-[#C9A45C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Inquire / Reserve</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(vehicle.id)}
                    aria-label="Toggle favorite"
                    className={`flex items-center justify-center gap-2 rounded-full border px-5 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                      favorited
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#E2C785]'
                        : 'border-[#272730] bg-[#08080A] text-[#F5F5F2] hover:border-[#C9A45C]'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${favorited ? 'fill-[#C9A45C] text-[#C9A45C]' : ''}`} />
                    <span>{favorited ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <a
                  href={buildWhatsAppUrl({ vehicle })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Concierge Inquiry</span>
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-[#A3A3AD]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                <span>210-point inspection dossier & enclosed delivery available nationwide.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications & Factory Highlights */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Engineering Dossier"
              title="Vehicle"
              accent="Specifications"
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[#272730] bg-[#121216] p-4"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3A3AD]">
                    {spec.label}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#F5F5F2]">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Bespoke Build Sheet"
              title="Notable"
              accent="Highlights"
            />
            <div className="mt-8 rounded-2xl border border-[#272730] bg-[#121216] p-6">
              <ul className="space-y-4">
                {vehicle.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#F5F5F2]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C9A45C]/15 text-[#C9A45C]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Vehicles */}
        <div className="mt-24 border-t border-[#272730] pt-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Curated Alternatives"
              title="Related"
              accent="Motorcars"
            />
            <Link
              to="/inventory"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A45C] transition hover:text-[#E2C785]"
            >
              Explore Entire Floor →
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {relatedVehicles.map((car, index) => (
              <VehicleCard key={car.id} vehicle={car} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
