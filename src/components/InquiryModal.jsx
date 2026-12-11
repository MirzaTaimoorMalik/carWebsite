import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { formatPrice } from '../data/vehicles';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function validateInquiry(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid telephone number (at least 7 digits).';
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Please include a brief note (at least 10 characters).';
  }
  return errors;
}

export default function InquiryModal() {
  const { vehicles, inquiryState, closeInquiry, saveInquiry, addToast } = useShowroom();
  const { open, vehicle } = inquiryState;

  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    selectedCarId: '',
    gallery: 'Beverly Hills Flagship',
    message: '',
  });

  useEffect(() => {
    if (open) {
      setSubmittedRecord(null);
      setErrors({});
      setForm({
        name: '',
        email: '',
        phone: '',
        selectedCarId: vehicle?.id || '',
        gallery: vehicle?.location || 'Beverly Hills Flagship',
        message: vehicle
          ? `I would like to arrange a private viewing and acquisition briefing for the ${vehicle.year} ${vehicle.brand} ${vehicle.model} (VIN: ${vehicle.vin}).`
          : '',
      });
    }
  }, [open, vehicle]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) closeInquiry();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, closeInquiry]);

  const activeVehicle = vehicles.find((v) => v.id === form.selectedCarId) || vehicle || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateInquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      addToast({
        type: 'error',
        title: 'Check Required Fields',
        message: 'Please correct the highlighted fields before submitting your inquiry.',
      });
      return;
    }

    const carLabel = activeVehicle
      ? `${activeVehicle.year} ${activeVehicle.brand} ${activeVehicle.model}`
      : 'General Showroom Consultation';

    const record = saveInquiry({
      source: 'Private Concierge Modal',
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      selectedCarId: activeVehicle?.id || null,
      selectedCar: carLabel,
      gallery: form.gallery,
      message: form.message.trim(),
    });

    setSubmittedRecord(record);
    addToast({
      type: 'success',
      title: 'Inquiry Saved & Dispatched',
      message: `Reference ${record.id} recorded for ${carLabel}.`,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={closeInquiry}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#C9A45C]/35 bg-[#121216] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeInquiry}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#272730] bg-[#1B1B22] text-[#A3A3AD] transition hover:border-[#C9A45C] hover:text-[#F5F5F2]"
            >
              <X className="h-4 w-4" />
            </button>

            {submittedRecord ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/15 text-[#C9A45C]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
                  Concierge Request Confirmed · {submittedRecord.id}
                </p>
                <h3 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
                  Your Private Specialist Awaits
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A3A3AD]">
                  Thank you, <span className="text-[#F5F5F2]">{submittedRecord.name}</span>. Your
                  inquiry for <span className="text-[#F5F5F2]">{submittedRecord.selectedCar}</span>{' '}
                  has been saved for our{' '}
                  <span className="text-[#F5F5F2]">{submittedRecord.gallery}</span> desk.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl({
                      vehicle: activeVehicle,
                      customMessage: submittedRecord.message,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-500/45 bg-emerald-500/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeInquiry}
                    className="rounded-full bg-[#C9A45C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
                  >
                    Return to Showroom
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="pr-8">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Private Concierge Desk</span>
                  </div>
                  <h3 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
                    {activeVehicle ? 'Inquire About This Motorcar' : 'Schedule a Private Viewing'}
                  </h3>
                </div>

                {activeVehicle && (
                  <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#272730] bg-[#08080A]/80 p-3">
                    <img
                      src={activeVehicle.image}
                      alt={`${activeVehicle.brand} ${activeVehicle.model}`}
                      className="h-16 w-24 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A45C]">
                        {activeVehicle.year} · {activeVehicle.brand}
                      </p>
                      <p className="truncate font-[var(--font-display)] text-lg font-medium text-[#F5F5F2]">
                        {activeVehicle.model}
                      </p>
                      <p className="text-xs font-semibold text-[#E2C785]">
                        {formatPrice(activeVehicle.price)}
                      </p>
                    </div>
                  </div>
                )}

                <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="Alexander Sterling"
                        className={`w-full rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                          errors.name
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-[#272730] focus:border-[#C9A45C]'
                        }`}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="client@domain.com"
                        className={`w-full rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                          errors.email
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-[#272730] focus:border-[#C9A45C]'
                        }`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                        Direct Telephone *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        placeholder="+1 (310) 555-0199"
                        className={`w-full rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                          errors.phone
                            ? 'border-red-500/70 focus:border-red-400'
                            : 'border-[#272730] focus:border-[#C9A45C]'
                        }`}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                        Preferred Gallery
                      </label>
                      <select
                        value={form.gallery}
                        onChange={(e) => setForm({ ...form, gallery: e.target.value })}
                        className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
                      >
                        <option>Beverly Hills Flagship</option>
                        <option>Manhattan Gallery</option>
                        <option>Miami Design District</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                      Selected Motorcar
                    </label>
                    <select
                      value={form.selectedCarId}
                      onChange={(e) => setForm({ ...form, selectedCarId: e.target.value })}
                      className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
                    >
                      <option value="">General Showroom Consultation</option>
                      {vehicles.map((car) => (
                        <option key={car.id} value={car.id}>
                          {car.year} {car.brand} {car.model} — {formatPrice(car.price)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#A3A3AD]">
                      Message & Preferences *
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Preferred appointment dates, trade-in details, or delivery destination..."
                      className={`w-full resize-none rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                        errors.message
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-[#272730] focus:border-[#C9A45C]'
                      }`}
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#A3A3AD]">
                      <ShieldCheck className="h-4 w-4 text-[#C9A45C]" />
                      Saved securely in browser
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl({ vehicle: activeVehicle })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="submit"
                        className="rounded-full bg-[#C9A45C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
                      >
                        Submit Request
                      </button>
                    </div>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
