import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Compass, Gem, ShieldCheck } from 'lucide-react';
import { locations, showroomPillars } from '../data/showroom';
import { useShowroom } from '../context/ShowroomContext';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  const { openInquiry } = useShowroom();

  return (
    <div className="min-h-screen bg-[#08080A] pb-24 pt-32 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Editorial Intro */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Established 2012"
              title="An Atelier Built for"
              accent="Discerning Collectors"
              description="Aurelia Motors was founded on a simple conviction: acquiring an icon of Stuttgart, Affalterbach, Maranello, or Goodwood demands the calm, transparency, and architectural poise of a private gallery."
            />

            <p className="mt-6 text-sm leading-relaxed text-[#A3A3AD] sm:text-base">
              Rejecting high-volume showroom floors, our specialists curate fewer than forty
              exceptional motorcars at any moment. Each vehicle is selected for low-mileage
              originality, rare factory options, and documented service lineage.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/inventory"
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
              >
                <span>Browse Inventory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openInquiry(null)}
                className="inline-flex items-center gap-2 rounded-full border border-[#272730] bg-[#121216] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#C9A45C]"
              >
                <span>Meet Our Advisors</span>
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#272730] bg-[#121216]">
              <img
                src="/images/showroom-lounge.jpg"
                alt="Aurelia Motors Private Lounge"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-[#08080A]/80 p-5 backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A45C]">
                  Private Viewing Protocol
                </p>
                <p className="mt-1 font-[var(--font-display)] text-xl text-[#F5F5F2]">
                  Acoustic-isolated salons with dedicated master technicians on site.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Numbers */}
        <div className="mt-20 grid grid-cols-2 gap-6 rounded-3xl border border-[#272730] bg-[#121216] p-8 sm:grid-cols-4 sm:p-10">
          {[
            { icon: Award, value: '14 Years', label: 'Private Collector Heritage' },
            { icon: ShieldCheck, value: '210-Pt', label: 'Factory Telemetry Audit' },
            { icon: Gem, value: '98%', label: 'Repeat Client Retention' },
            { icon: Compass, value: '3 Cities', label: 'Flagship North American Salons' },
          ].map((stat) => (
            <div key={stat.label}>
              <stat.icon className="h-5 w-5 text-[#C9A45C]" />
              <p className="mt-4 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A3A3AD]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="mt-24">
          <SectionHeading
            align="center"
            eyebrow="Our Methodology"
            title="Four Pillars of"
            accent="Aurelia"
            description="Every transaction is guided by rigorous technical diligence and bespoke hospitality."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {showroomPillars.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-2xl border border-[#272730] bg-[#121216] p-7"
              >
                <span className="font-[var(--font-display)] text-3xl italic text-[#C9A45C]">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD]">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gallery Preview */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="Where to Find Us"
            title="Flagship"
            accent="Galleries"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {locations.map((loc) => (
              <div
                key={loc.city}
                className="rounded-2xl border border-[#272730] bg-[#121216] p-7 transition hover:border-[#C9A45C]/50"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A45C]">
                  {loc.label}
                </p>
                <h3 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
                  {loc.city}
                </h3>
                <p className="mt-4 text-sm text-[#A3A3AD]">{loc.address}</p>
                <p className="mt-3 text-sm font-medium text-[#F5F5F2]">{loc.phone}</p>
                <p className="mt-2 text-xs text-[#A3A3AD]">{loc.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
