import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Heart, Gauge, Zap, MapPin } from 'lucide-react';
import { formatPrice } from '../data/vehicles';
import { useShowroom } from '../context/ShowroomContext';

export default function VehicleCard({ vehicle, index = 0 }) {
  const { isFavorite, toggleFavorite } = useShowroom();
  const favorited = isFavorite(vehicle.id);
  const isSold = vehicle.status === 'Sold';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.08, 0.32), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#272730] bg-[#121216] transition-all duration-500 hover:border-[#C9A45C]/50 hover:shadow-[0_24px_60px_-20px_rgba(201,164,92,0.2)]"
    >
      {/* Image Frame */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#08080A]">
        <Link to={`/inventory/${vehicle.id}`} className="block h-full w-full">
          <img
            src={vehicle.image}
            alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30 opacity-85" />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[#C9A45C]/35 bg-[#08080A]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E2C785] backdrop-blur-md">
              {vehicle.badge}
            </span>
            {isSold && (
              <span className="rounded-full border border-red-500/50 bg-red-600/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                Sold
              </span>
            )}
          </div>

          <button
            type="button"
            aria-label={favorited ? 'Remove from favorites' : 'Save to favorites'}
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(vehicle.id);
            }}
            className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
              favorited
                ? 'border-[#C9A45C] bg-[#C9A45C] text-[#08080A]'
                : 'border-white/15 bg-[#08080A]/75 text-[#F5F5F2] hover:border-[#C9A45C] hover:text-[#C9A45C]'
            }`}
          >
            <Heart className={`h-4 w-4 ${favorited ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Location Tag */}
        <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-1.5 text-[11px] font-medium text-[#A3A3AD]">
          <MapPin className="h-3.5 w-3.5 text-[#C9A45C]" />
          <span>{vehicle.location}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.22em] text-[#C9A45C]">
            <span>{vehicle.brand}</span>
            <span className="text-[#A3A3AD]">{vehicle.year}</span>
          </div>

          <Link to={`/inventory/${vehicle.id}`} className="mt-1.5 block">
            <h3 className="font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#F5F5F2] transition-colors group-hover:text-[#E2C785]">
              {vehicle.model}
            </h3>
          </Link>

          <p className="mt-1 text-xs text-[#A3A3AD]">{vehicle.exteriorColor}</p>

          {/* Key Performance Row */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#272730] py-3 text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#A3A3AD]">Output</span>
              <span className="mt-0.5 flex items-center gap-1 font-medium text-[#F5F5F2]">
                <Zap className="h-3 w-3 text-[#C9A45C]" />
                {vehicle.horsepower}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#A3A3AD]">0–60 mph</span>
              <span className="mt-0.5 block font-medium text-[#F5F5F2]">
                {vehicle.acceleration.split(' ')[0]}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#A3A3AD]">Mileage</span>
              <span className="mt-0.5 flex items-center gap-1 font-medium text-[#F5F5F2]">
                <Gauge className="h-3 w-3 text-[#C9A45C]" />
                {vehicle.mileage}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Price & Action */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#A3A3AD]">
              Acquisition Price
            </span>
            <span className="text-lg font-semibold tracking-tight text-[#F5F5F2]">
              {formatPrice(vehicle.price)}
            </span>
          </div>

          <Link
            to={`/inventory/${vehicle.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/45 bg-[#1B1B22] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F2] transition-all duration-300 hover:border-[#C9A45C] hover:bg-[#C9A45C] hover:text-[#08080A]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
