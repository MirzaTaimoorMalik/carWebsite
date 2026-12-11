import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Loader2, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import SectionHeading from '../components/SectionHeading';
import VehicleCard from '../components/VehicleCard';

const PAGE_SIZE = 6;

const PRICE_RANGES = [
  { value: 'All', label: 'All Price Ranges' },
  { value: 'under-200k', label: 'Under $200,000' },
  { value: '200k-300k', label: '$200,000 – $300,000' },
  { value: '300k-500k', label: '$300,000 – $500,000' },
  { value: '500k-plus', label: '$500,000+' },
];

function matchesPriceRange(price, range) {
  if (range === 'under-200k') return price < 200000;
  if (range === '200k-300k') return price >= 200000 && price <= 300000;
  if (range === '300k-500k') return price > 300000 && price <= 500000;
  if (range === '500k-plus') return price > 500000;
  return true;
}

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#272730] bg-[#121216] p-0">
      <div className="aspect-[16/10] animate-pulse bg-[#1B1B22]" />
      <div className="space-y-4 p-6">
        <div className="h-3 w-24 animate-pulse rounded bg-[#1B1B22]" />
        <div className="h-6 w-3/4 animate-pulse rounded bg-[#1B1B22]" />
        <div className="grid grid-cols-3 gap-2 border-y border-[#272730] py-3">
          <div className="h-8 animate-pulse rounded bg-[#1B1B22]" />
          <div className="h-8 animate-pulse rounded bg-[#1B1B22]" />
          <div className="h-8 animate-pulse rounded bg-[#1B1B22]" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-6 w-28 animate-pulse rounded bg-[#1B1B22]" />
          <div className="h-9 w-28 animate-pulse rounded-full bg-[#1B1B22]" />
        </div>
      </div>
    </div>
  );
}

export default function Inventory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { vehicles, addToast } = useShowroom();
  const initialBrand = searchParams.get('brand') || 'All';

  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedFuel, setSelectedFuel] = useState('All');
  const [selectedTransmission, setSelectedTransmission] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isFiltering, setIsFiltering] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  useEffect(() => {
    const paramBrand = searchParams.get('brand');
    if (paramBrand) {
      setSelectedBrand(paramBrand);
    }
  }, [searchParams]);

  const brandOptions = useMemo(
    () => ['All', ...Array.from(new Set(vehicles.map((v) => v.brand)))],
    [vehicles]
  );
  const yearOptions = useMemo(
    () => ['All', ...Array.from(new Set(vehicles.map((v) => String(v.year)))).sort((a, b) => Number(b) - Number(a))],
    [vehicles]
  );
  const fuelOptions = useMemo(
    () => ['All', ...Array.from(new Set(vehicles.map((v) => v.fuelType)))],
    [vehicles]
  );
  const transmissionOptions = useMemo(
    () => ['All', ...Array.from(new Set(vehicles.map((v) => v.transmissionType)))],
    [vehicles]
  );

  const triggerFilterShimmer = () => {
    setIsFiltering(true);
    setVisibleCount(PAGE_SIZE);
  };

  useEffect(() => {
    if (!isFiltering) return undefined;
    const timer = setTimeout(() => setIsFiltering(false), 220);
    return () => clearTimeout(timer);
  }, [isFiltering, query, selectedBrand, selectedYear, selectedFuel, selectedTransmission, priceRange, sortBy]);

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    triggerFilterShimmer();
    if (brand === 'All') {
      searchParams.delete('brand');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ brand }, { replace: true });
    }
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedBrand('All');
    setSelectedYear('All');
    setSelectedFuel('All');
    setSelectedTransmission('All');
    setPriceRange('All');
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
    triggerFilterShimmer();
    addToast({
      type: 'info',
      title: 'Filters Cleared',
      message: `Displaying all ${vehicles.length} curated showroom vehicles.`,
    });
  };

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = vehicles.filter((v) => {
      if (selectedBrand !== 'All' && v.brand !== selectedBrand) return false;
      if (selectedYear !== 'All' && String(v.year) !== selectedYear) return false;
      if (selectedFuel !== 'All' && v.fuelType !== selectedFuel) return false;
      if (selectedTransmission !== 'All' && v.transmissionType !== selectedTransmission) return false;
      if (!matchesPriceRange(v.price, priceRange)) return false;

      if (q) {
        const haystack = `${v.brand} ${v.model} ${v.year} ${v.exteriorColor} ${v.powertrain} ${v.location}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'year-desc') sorted.sort((a, b) => b.year - a.year);
    if (sortBy === 'featured') sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [vehicles, query, selectedBrand, selectedYear, selectedFuel, selectedTransmission, priceRange, sortBy]);

  const displayedVehicles = filteredVehicles.slice(0, visibleCount);
  const remainingCount = Math.max(filteredVehicles.length - displayedVehicles.length, 0);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + PAGE_SIZE);
      setIsLoadingMore(false);
    }, 320);
  };

  const hasActiveFilters =
    query !== '' ||
    selectedBrand !== 'All' ||
    selectedYear !== 'All' ||
    selectedFuel !== 'All' ||
    selectedTransmission !== 'All' ||
    priceRange !== 'All';

  return (
    <div className="min-h-screen bg-[#08080A] pb-24 pt-32 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#272730] pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Curated Collection"
            title="Showroom"
            accent="Inventory"
            description="Browse certified collector motorcars available for immediate private viewing and enclosed delivery."
          />

          <div className="flex items-center gap-3 rounded-full border border-[#272730] bg-[#121216] px-5 py-2.5 text-xs text-[#A3A3AD]">
            <span className="h-2 w-2 rounded-full bg-[#C9A45C]" />
            <span>
              Showing <strong className="text-[#F5F5F2]">{displayedVehicles.length}</strong> of{' '}
              <strong className="text-[#F5F5F2]">{filteredVehicles.length}</strong> matching vehicles
            </span>
          </div>
        </div>

        {/* Search & Filter Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 rounded-2xl border border-[#272730] bg-[#121216] p-5 sm:p-6"
        >
          {/* Top Bar: Search + Dropdowns */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="relative lg:col-span-4">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A45C]" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  triggerFilterShimmer();
                }}
                placeholder="Search car name, model, or color..."
                className="w-full rounded-xl border border-[#272730] bg-[#08080A] py-3 pl-11 pr-4 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition focus:border-[#C9A45C]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-8">
              <select
                aria-label="Filter by price range"
                value={priceRange}
                onChange={(e) => {
                  setPriceRange(e.target.value);
                  triggerFilterShimmer();
                }}
                className="rounded-xl border border-[#272730] bg-[#08080A] px-3 py-3 text-xs font-medium text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by model year"
                value={selectedYear}
                onChange={(e) => {
                  setSelectedYear(e.target.value);
                  triggerFilterShimmer();
                }}
                className="rounded-xl border border-[#272730] bg-[#08080A] px-3 py-3 text-xs font-medium text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
              >
                {yearOptions.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr === 'All' ? 'All Years' : yr}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by fuel type"
                value={selectedFuel}
                onChange={(e) => {
                  setSelectedFuel(e.target.value);
                  triggerFilterShimmer();
                }}
                className="rounded-xl border border-[#272730] bg-[#08080A] px-3 py-3 text-xs font-medium text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
              >
                {fuelOptions.map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel === 'All' ? 'All Fuel Types' : fuel}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by transmission"
                value={selectedTransmission}
                onChange={(e) => {
                  setSelectedTransmission(e.target.value);
                  triggerFilterShimmer();
                }}
                className="rounded-xl border border-[#272730] bg-[#08080A] px-3 py-3 text-xs font-medium text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
              >
                {transmissionOptions.map((trans) => (
                  <option key={trans} value={trans}>
                    {trans === 'All' ? 'All Transmissions' : trans}
                  </option>
                ))}
              </select>

              <select
                aria-label="Sort vehicles"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  triggerFilterShimmer();
                }}
                className="col-span-2 rounded-xl border border-[#272730] bg-[#08080A] px-3 py-3 text-xs font-medium text-[#F5F5F2] outline-none transition focus:border-[#C9A45C] sm:col-span-1"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Year: Newest First</option>
              </select>
            </div>
          </div>

          {/* Brand Quick Filter Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#272730] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#C9A45C]" />
                Brand:
              </span>
              {brandOptions.map((brand) => {
                const active = selectedBrand === brand;
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => handleBrandChange(brand)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-[#C9A45C] text-[#08080A]'
                        : 'border border-[#272730] bg-[#08080A] text-[#A3A3AD] hover:border-[#C9A45C]/50 hover:text-[#F5F5F2]'
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E2C785] transition hover:bg-[#C9A45C] hover:text-[#08080A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Vehicle Grid / Loading State / Empty State */}
        {isFiltering ? (
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: Math.min(filteredVehicles.length || 3, PAGE_SIZE) }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : displayedVehicles.length > 0 ? (
          <>
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {displayedVehicles.map((vehicle, index) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
              ))}
            </div>

            {/* Pagination / Load More Controls */}
            {remainingCount > 0 && (
              <div className="mt-14 flex flex-col items-center gap-4">
                <p className="text-xs uppercase tracking-[0.22em] text-[#A3A3AD]">
                  Showing {displayedVehicles.length} of {filteredVehicles.length} vehicles
                </p>
                <button
                  type="button"
                  disabled={isLoadingMore}
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-3 rounded-full border border-[#C9A45C]/55 bg-[#121216] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#E2C785] transition hover:bg-[#C9A45C] hover:text-[#08080A] disabled:opacity-60"
                >
                  {isLoadingMore ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Loading Collection...</span>
                    </>
                  ) : (
                    <>
                      <span>Load More Motorcars ({remainingCount} remaining)</span>
                      <ChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-14 rounded-2xl border border-[#272730] bg-[#121216] px-6 py-16 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A45C]">
              No Exact Matches
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
              Refine Your Criteria
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#A3A3AD]">
              Our off-market sourcing desk frequently locates bespoke allocations not yet listed on
              the public floor. Clear your filters or contact our specialists.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-[#C9A45C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
