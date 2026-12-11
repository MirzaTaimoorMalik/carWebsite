import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  ChevronRight,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { brands as baseBrands, formatPrice } from '../data/vehicles';
import { showroomPillars, testimonials } from '../data/showroom';
import { useShowroom } from '../context/ShowroomContext';
import SectionHeading from '../components/SectionHeading';
import VehicleCard from '../components/VehicleCard';

export default function Home() {
  const { vehicles, openInquiry } = useShowroom();

  const featuredVehicles = vehicles.filter((v) => v.featured).slice(0, 6);
  const latestArrivals = vehicles.filter((v) => v.latestArrival).slice(0, 3);
  const brands = baseBrands.map((b) => ({
    ...b,
    count: vehicles.filter((v) => v.brand === b.name).length,
  }));

  return (
    <div className="bg-[#08080A]">
      {/* 1. Full-Screen Car Hero Section */}
      <section className="relative flex min-h-screen items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-20 sm:pt-32">
        {/* Background Studio Image */}
        <div className="absolute inset-0">
          <motion.img
            initial={{ scale: 1.08, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            src="/images/hero-showroom.jpg"
            alt="Aurelia Motors Flagship Showroom"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/75 to-[#08080A]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A45C]/40 bg-[#121216]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E2C785] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span>Beverly Hills · Manhattan · Miami</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-[var(--font-display)] text-5xl font-medium leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-6xl lg:text-7xl"
            >
              Automotive Artistry,{' '}
              <span className="italic gold-gradient-text">Curated Without Compromise.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.4 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A3A3AD] sm:text-lg"
            >
              Discover collector-grade Porsche, Mercedes-AMG, BMW M, Ferrari, and Rolls-Royce
              commissions—hand-selected for provenance, bespoke specification, and driving purity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/inventory"
                className="inline-flex items-center gap-3 rounded-full bg-[#C9A45C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition-all duration-300 hover:bg-[#E2C785] hover:shadow-[0_14px_35px_-10px_rgba(201,164,92,0.55)]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => openInquiry(null)}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#121216]/75 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2] backdrop-blur-md transition-all duration-300 hover:border-[#C9A45C] hover:text-[#C9A45C]"
              >
                <Calendar className="h-4 w-4 text-[#C9A45C]" />
                <span>Book Private Viewing</span>
              </button>
            </motion.div>
          </div>

          {/* Hero Bottom Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {[
              { value: '210-Pt', label: 'Marque Provenance Audit' },
              { value: '$480M+', label: 'Collector Portfolio Placed' },
              { value: '72 Hr', label: 'Enclosed Global Dispatch' },
              { value: '100%', label: 'Factory Build Verified' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-[var(--font-display)] text-3xl font-medium text-[#E2C785] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A3A3AD]">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Popular Brands Section */}
      <section className="border-y border-[#272730] bg-[#121216]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Iconic Marques"
              title="Houses of"
              accent="Engineering"
              description="Filter our private floor directly by the world’s most revered automotive ateliers."
            />
            <Link
              to="/inventory"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A45C] transition hover:text-[#E2C785]"
            >
              <span>View Full Inventory</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {brands.map((brand, idx) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  to={`/inventory?brand=${encodeURIComponent(brand.name)}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#272730] bg-[#08080A] p-5 transition-all duration-300 hover:border-[#C9A45C]/60 hover:bg-[#1B1B22]"
                >
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3A3AD]">
                      {brand.origin.split(',')[0]}
                    </span>
                    <h3 className="mt-2 font-[var(--font-display)] text-xl font-medium text-[#F5F5F2] transition-colors group-hover:text-[#E2C785]">
                      {brand.name}
                    </h3>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#272730] pt-3 text-[11px] text-[#A3A3AD]">
                    <span>{brand.count} {brand.count === 1 ? 'Vehicle' : 'Vehicles'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A45C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Vehicles */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="The Signature Floor"
              title="Featured"
              accent="Commissions"
              description="Rare allocations and bespoke specifications currently housed across our private North American galleries."
            />
            <Link
              to="/inventory"
              className="inline-flex items-center gap-2 rounded-full border border-[#272730] bg-[#121216] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#C9A45C]"
            >
              <span>All {vehicles.length} Motorcars</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Latest Arrivals Editorial Spotlight */}
      <section className="border-y border-[#272730] bg-[#121216] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Just Cleared Inspection"
            title="Latest"
            accent="Arrivals"
            description="Newly acquired motorcars completing our 210-point paint, telemetry, and mechanical certification."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {latestArrivals.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-[#272730] bg-[#08080A]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#C9A45C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#08080A]">
                    New Arrival
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A45C]">
                    {car.year} · {car.brand}
                  </p>
                  <h3 className="mt-1.5 font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                    {car.model}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A3A3AD]">
                    {car.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#272730] pt-4">
                    <span className="text-base font-semibold text-[#F5F5F2]">
                      {formatPrice(car.price)}
                    </span>
                    <Link
                      to={`/inventory/${car.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A45C] transition hover:text-[#E2C785]"
                    >
                      <span>Inspect Specs</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="The Aurelia Standard"
                title="Why Collectors"
                accent="Trust Us"
                description="Acquiring an extraordinary automobile should feel as considered and refined as the engineering behind the wheel."
              />

              <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#272730]">
                <img
                  src="/images/luxury-interior-detail.jpg"
                  alt="Bespoke Automotive Craftsmanship"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#08080A]/80 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-[#C9A45C]" />
                    <span className="text-xs font-medium text-[#F5F5F2]">
                      Certified Paint Depth & Telemetry
                    </span>
                  </div>
                  <Award className="h-4 w-4 text-[#C9A45C]" />
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {showroomPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#272730] bg-[#121216] p-7 transition-colors duration-300 hover:border-[#C9A45C]/45"
                >
                  <span className="font-[var(--font-display)] text-3xl italic text-[#C9A45C]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-4 font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD]">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="border-t border-[#272730] bg-[#121216]/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Client Reflections"
            title="Voices From Our"
            accent="Private Registry"
            description="Endorsements from collectors, architects, and executives who entrust their garages to Aurelia."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, idx) => (
              <motion.blockquote
                key={item.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="flex flex-col justify-between rounded-2xl border border-[#272730] bg-[#08080A] p-7"
              >
                <div>
                  <Quote className="h-7 w-7 text-[#C9A45C]/70" />
                  <p className="mt-5 font-[var(--font-display)] text-xl italic leading-relaxed text-[#F5F5F2]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-7 border-t border-[#272730] pt-4">
                  <p className="text-sm font-semibold text-[#F5F5F2]">{item.author}</p>
                  <p className="mt-0.5 text-xs text-[#A3A3AD]">{item.role}</p>
                  <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C9A45C]">
                    {item.vehicle}
                  </p>
                </div>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#C9A45C]/35 bg-[#121216]">
            <img
              src="/images/showroom-lounge.jpg"
              alt="Aurelia Private Lounge"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/85 to-[#08080A]/55" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-7 py-14 sm:px-12 lg:flex-row lg:items-center lg:py-20">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A45C]">
                  Bespoke Acquisition & Sourcing
                </p>
                <h2 className="mt-3 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2] sm:text-5xl">
                  Seeking a Rare Allocation or{' '}
                  <span className="italic text-[#C9A45C]">Private Consultation?</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A3A3AD] sm:text-base">
                  Connect directly with our senior specialists for off-market collector vehicles,
                  after-hours gallery appointments, or enclosed global delivery.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openInquiry(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
                >
                  <span>Request Concierge</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#08080A]/70 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2] backdrop-blur-md transition hover:border-[#C9A45C] hover:text-[#C9A45C]"
                >
                  <span>Gallery Locations</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
