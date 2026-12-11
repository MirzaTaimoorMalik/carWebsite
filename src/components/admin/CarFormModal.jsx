import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Trash2, Upload, X } from 'lucide-react';

const PRESET_IMAGES = [
  { label: 'Porsche Studio', src: '/images/porsche-911-gt3.jpg' },
  { label: 'Mercedes-AMG Studio', src: '/images/mercedes-amg-gt.jpg' },
  { label: 'BMW M Studio', src: '/images/bmw-m8-competition.jpg' },
  { label: 'Ferrari Studio', src: '/images/ferrari-roma.jpg' },
  { label: 'Aston Martin Studio', src: '/images/aston-martin-db12.jpg' },
  { label: 'Rolls-Royce Studio', src: '/images/rolls-royce-spectre.jpg' },
  { label: 'Lamborghini Studio', src: '/images/lamborghini-revuelto.jpg' },
  { label: 'Hero Showroom', src: '/images/hero-showroom.jpg' },
  { label: 'Luxury Cockpit', src: '/images/luxury-interior-detail.jpg' },
];

const EMPTY_FORM = {
  brand: '',
  model: '',
  year: 2025,
  category: 'Grand Tourer',
  price: '',
  mileage: '0 mi',
  exteriorColor: '',
  interiorColor: '',
  powertrain: '',
  horsepower: '',
  torque: '',
  acceleration: '',
  topSpeed: '',
  transmission: '',
  transmissionType: 'Automatic',
  drivetrain: 'All-Wheel Drive',
  fuelType: 'Gasoline',
  vin: '',
  location: 'Beverly Hills Flagship',
  badge: 'Atelier Curated',
  status: 'Available',
  featured: false,
  latestArrival: true,
  image: '/images/hero-showroom.jpg',
  gallery: ['/images/hero-showroom.jpg', '/images/luxury-interior-detail.jpg'],
  description: '',
  highlightsText: '',
};

/**
 * Optimizes a locally selected image file into a compact JPEG Data URL
 * so multiple uploads fit reliably inside browser localStorage.
 */
function readImageAsOptimizedDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const maxWidth = 1100;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function CarFormModal({ open, initialCar = null, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (initialCar) {
      setForm({
        ...EMPTY_FORM,
        ...initialCar,
        price: String(initialCar.price ?? ''),
        year: Number(initialCar.year || 2025),
        status: initialCar.status || 'Available',
        highlightsText: Array.isArray(initialCar.highlights)
          ? initialCar.highlights.join('\n')
          : '',
        gallery:
          Array.isArray(initialCar.gallery) && initialCar.gallery.length > 0
            ? initialCar.gallery
            : [initialCar.image || '/images/hero-showroom.jpg'],
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [open, initialCar]);

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      const uploadedUrls = await Promise.all(files.map(readImageAsOptimizedDataUrl));
      setForm((prev) => {
        const mergedGallery = Array.from(new Set([...uploadedUrls, ...prev.gallery]));
        return {
          ...prev,
          image: uploadedUrls[0],
          gallery: mergedGallery,
        };
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removeGalleryImage = (srcToRemove) => {
    setForm((prev) => {
      const remaining = prev.gallery.filter((src) => src !== srcToRemove);
      const safeGallery = remaining.length > 0 ? remaining : ['/images/hero-showroom.jpg'];
      const nextPrimary = prev.image === srcToRemove ? safeGallery[0] : prev.image;
      return {
        ...prev,
        image: nextPrimary,
        gallery: safeGallery,
      };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.brand.trim()) nextErrors.brand = 'Brand is required.';
    if (!form.model.trim()) nextErrors.model = 'Model is required.';
    const numPrice = Number(form.price);
    if (!numPrice || numPrice <= 0) nextErrors.price = 'Enter a valid price greater than 0.';
    const numYear = Number(form.year);
    if (!numYear || numYear < 1950 || numYear > 2030) nextErrors.year = 'Enter a valid model year.';
    if (!form.powertrain.trim()) nextErrors.powertrain = 'Powertrain is required.';
    if (!form.horsepower.trim()) nextErrors.horsepower = 'Horsepower is required.';
    if (!form.description.trim()) nextErrors.description = 'Description is required.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const highlights = form.highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      brand: form.brand.trim(),
      model: form.model.trim(),
      year: Number(form.year),
      category: form.category,
      price: Number(form.price),
      mileage: form.mileage.trim() || '0 mi',
      exteriorColor: form.exteriorColor.trim() || 'Obsidian Black Metallic',
      interiorColor: form.interiorColor.trim() || 'Bespoke Nappa Leather',
      powertrain: form.powertrain.trim(),
      horsepower: form.horsepower.trim(),
      torque: form.torque.trim() || '500 lb-ft',
      acceleration: form.acceleration.trim() || '3.2s (0-60 mph)',
      topSpeed: form.topSpeed.trim() || '190 mph',
      transmission: form.transmission.trim() || '8-Speed Dual-Clutch',
      transmissionType: form.transmissionType,
      drivetrain: form.drivetrain.trim() || 'All-Wheel Drive',
      fuelType: form.fuelType,
      vin: form.vin.trim() || `AUR${Date.now().toString().slice(-10)}`,
      location: form.location,
      badge: form.badge.trim() || 'Atelier Curated',
      status: form.status,
      featured: Boolean(form.featured),
      latestArrival: Boolean(form.latestArrival),
      image: form.image || form.gallery[0] || '/images/hero-showroom.jpg',
      gallery: form.gallery.length > 0 ? form.gallery : [form.image || '/images/hero-showroom.jpg'],
      description: form.description.trim(),
      highlights: highlights.length > 0 ? highlights : ['210-Point Marque Inspection Certified'],
    };

    onSave(payload);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C9A45C]/35 bg-[#121216] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close form"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#272730] bg-[#08080A] text-[#A3A3AD] transition hover:border-[#C9A45C] hover:text-[#F5F5F2]"
            >
              <X className="h-4 w-4" />
            </button>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
                Inventory Atelier
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
                {initialCar ? `Edit ${initialCar.brand} ${initialCar.model}` : 'Add New Motorcar'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              {/* Image Upload & Selection */}
              <div className="rounded-2xl border border-[#272730] bg-[#08080A] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2]">
                      Vehicle Imagery
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#A3A3AD]">
                      Upload local image files or choose a studio preset. Click any thumbnail to set
                      primary cover.
                    </p>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C9A45C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#08080A] transition hover:bg-[#E2C785]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploading ? 'Processing...' : 'Upload Local Images'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Current Gallery Thumbnails */}
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {form.gallery.map((src, idx) => {
                    const isPrimary = form.image === src;
                    return (
                      <div
                        key={`${src.slice(0, 40)}-${idx}`}
                        className={`group relative aspect-[16/10] overflow-hidden rounded-xl border ${
                          isPrimary ? 'border-[#C9A45C] ring-2 ring-[#C9A45C]/30' : 'border-[#272730]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, image: src }))}
                          className="h-full w-full"
                          title="Set as primary cover"
                        >
                          <img src={src} alt={`Gallery ${idx + 1}`} className="h-full w-full object-cover" />
                        </button>
                        {isPrimary && (
                          <span className="pointer-events-none absolute left-1.5 top-1.5 rounded bg-[#C9A45C] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#08080A]">
                            Cover
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(src)}
                          aria-label="Remove image"
                          className="absolute right-1.5 top-1.5 hidden h-6 w-6 items-center justify-center rounded-full bg-black/80 text-red-300 group-hover:flex"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Studio Preset Picker */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#272730] pt-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3AD]">
                    <ImagePlus className="h-3 w-3 text-[#C9A45C]" />
                    Add Preset:
                  </span>
                  {PRESET_IMAGES.map((preset) => (
                    <button
                      key={preset.src}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          image: prev.image || preset.src,
                          gallery: prev.gallery.includes(preset.src)
                            ? prev.gallery
                            : [...prev.gallery, preset.src],
                        }))
                      }
                      className="rounded-full border border-[#272730] bg-[#121216] px-2.5 py-1 text-[10px] text-[#A3A3AD] transition hover:border-[#C9A45C] hover:text-[#E2C785]"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Details */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Brand *
                  </label>
                  <input
                    type="text"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="Porsche"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.brand && <p className="mt-1 text-xs text-red-400">{errors.brand}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Model *
                  </label>
                  <input
                    type="text"
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                    placeholder="911 S/T Heritage"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.model && <p className="mt-1 text-xs text-red-400">{errors.model}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Year *
                  </label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.year && <p className="mt-1 text-xs text-red-400">{errors.year}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="325000"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.price && <p className="mt-1 text-xs text-red-400">{errors.price}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  >
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Body Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  >
                    <option>Supercar</option>
                    <option>Grand Tourer</option>
                    <option>Track Coupe</option>
                    <option>Luxury Coupe</option>
                    <option>Ultra Luxury</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Gallery Location
                  </label>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  >
                    <option>Beverly Hills Flagship</option>
                    <option>Manhattan Gallery</option>
                    <option>Miami Design District</option>
                  </select>
                </div>
              </div>

              {/* Specifications */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Powertrain *
                  </label>
                  <input
                    type="text"
                    value={form.powertrain}
                    onChange={(e) => setForm({ ...form, powertrain: e.target.value })}
                    placeholder="4.0L Twin-Turbo V8"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.powertrain && (
                    <p className="mt-1 text-xs text-red-400">{errors.powertrain}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Horsepower *
                  </label>
                  <input
                    type="text"
                    value={form.horsepower}
                    onChange={(e) => setForm({ ...form, horsepower: e.target.value })}
                    placeholder="650 hp"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                  {errors.horsepower && (
                    <p className="mt-1 text-xs text-red-400">{errors.horsepower}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    0–60 mph
                  </label>
                  <input
                    type="text"
                    value={form.acceleration}
                    onChange={(e) => setForm({ ...form, acceleration: e.target.value })}
                    placeholder="2.8s (0-60 mph)"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Fuel Type
                  </label>
                  <select
                    value={form.fuelType}
                    onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  >
                    <option>Gasoline</option>
                    <option>Hybrid</option>
                    <option>Electric</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Transmission Type
                  </label>
                  <select
                    value={form.transmissionType}
                    onChange={(e) => setForm({ ...form, transmissionType: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  >
                    <option>Dual-Clutch</option>
                    <option>Automatic</option>
                    <option>Single-Speed EV</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Mileage
                  </label>
                  <input
                    type="text"
                    value={form.mileage}
                    onChange={(e) => setForm({ ...form, mileage: e.target.value })}
                    placeholder="240 mi"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Top Speed
                  </label>
                  <input
                    type="text"
                    value={form.topSpeed}
                    onChange={(e) => setForm({ ...form, topSpeed: e.target.value })}
                    placeholder="202 mph"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Exterior Color
                  </label>
                  <input
                    type="text"
                    value={form.exteriorColor}
                    onChange={(e) => setForm({ ...form, exteriorColor: e.target.value })}
                    placeholder="Obsidian Black Metallic"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Transmission Label
                  </label>
                  <input
                    type="text"
                    value={form.transmission}
                    onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                    placeholder="8-Speed PDK Dual-Clutch"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                    Edition Badge
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Atelier Curated"
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-6 rounded-xl border border-[#272730] bg-[#08080A] px-4 py-3.5">
                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#F5F5F2]">
                  <input
                    type="checkbox"
                    checked={Boolean(form.featured)}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-[#C9A45C]"
                  />
                  <span>Feature on Home Page</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#F5F5F2]">
                  <input
                    type="checkbox"
                    checked={Boolean(form.latestArrival)}
                    onChange={(e) => setForm({ ...form, latestArrival: e.target.checked })}
                    className="h-4 w-4 accent-[#C9A45C]"
                  />
                  <span>Mark as Latest Arrival</span>
                </label>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                  Editorial Description *
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe provenance, bespoke options, and driving character..."
                  className="w-full resize-none rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-400">{errors.description}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                  Build Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                  placeholder="Carbon Ceramic Brakes&#10;Forged Magnesium Wheels&#10;Full Paint Protection Film"
                  className="w-full resize-none rounded-xl border border-[#272730] bg-[#08080A] px-3.5 py-2.5 text-sm text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#272730] pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#272730] bg-[#08080A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#A3A3AD] transition hover:text-[#F5F5F2]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#C9A45C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
                >
                  {initialCar ? 'Save Changes' : 'Publish Vehicle'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
