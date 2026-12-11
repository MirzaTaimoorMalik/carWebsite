import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { locations } from '../data/showroom';
import { formatPrice } from '../data/vehicles';
import { useShowroom } from '../context/ShowroomContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import SectionHeading from '../components/SectionHeading';

function validateContactForm(form) {
  const errors = {};
  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (minimum 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone number (minimum 7 digits).';
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const { vehicles, inquiries, saveInquiry, clearInquiries, addToast } = useShowroom();
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    selectedCarId: '',
    gallery: 'Beverly Hills Flagship',
    message: '',
  });

  const selectedVehicle = vehicles.find((v) => v.id === form.selectedCarId) || null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      addToast({
        type: 'error',
        title: 'Validation Required',
        message: 'Please review the highlighted fields in your inquiry form.',
      });
      return;
    }

    const carLabel = selectedVehicle
      ? `${selectedVehicle.year} ${selectedVehicle.brand} ${selectedVehicle.model}`
      : 'General Showroom Consultation';

    const record = saveInquiry({
      source: 'Contact Page',
      name: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      selectedCarId: selectedVehicle?.id || null,
      selectedCar: carLabel,
      gallery: form.gallery,
      message: form.message.trim(),
    });

    setSubmittedRecord(record);
    setErrors({});
    addToast({
      type: 'success',
      title: 'Inquiry Saved & Dispatched',
      message: `Reference ${record.id} saved for ${carLabel}.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#08080A] pb-24 pt-32 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Concierge Desk"
          title="Begin a Private"
          accent="Conversation"
          description="Arrange an after-hours salon appointment, request a factory build sheet, or consult with our acquisition specialists."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-[#272730] bg-[#121216] p-7 sm:p-10 lg:col-span-7"
          >
            {submittedRecord ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/15 text-[#C9A45C]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
                  Inquiry Saved · {submittedRecord.id}
                </p>
                <h2 className="mt-2 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
                  We Have Received Your Brief
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A3A3AD]">
                  Thank you, <span className="text-[#F5F5F2]">{submittedRecord.name}</span>. Your
                  request regarding{' '}
                  <span className="text-[#F5F5F2]">{submittedRecord.selectedCar}</span> is saved and
                  assigned to our <span className="text-[#F5F5F2]">{submittedRecord.gallery}</span>{' '}
                  concierge team.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl({
                      vehicle: selectedVehicle,
                      customMessage: submittedRecord.message,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-500/45 bg-emerald-500/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setForm({
                        fullName: '',
                        email: '',
                        phone: '',
                        selectedCarId: '',
                        gallery: 'Beverly Hills Flagship',
                        message: '',
                      });
                    }}
                    className="rounded-full border border-[#C9A45C]/50 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C785] transition hover:bg-[#C9A45C] hover:text-[#08080A]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm({ ...form, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      placeholder="Evelyn Montgomery"
                      className={`w-full rounded-xl border bg-[#08080A] px-4 py-3.5 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                        errors.fullName
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-[#272730] focus:border-[#C9A45C]'
                      }`}
                    />
                    {errors.fullName && <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="client@atelier.com"
                      className={`w-full rounded-xl border bg-[#08080A] px-4 py-3.5 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                        errors.email
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-[#272730] focus:border-[#C9A45C]'
                      }`}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                      Telephone *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({ ...form, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="+1 (310) 555-0194"
                      className={`w-full rounded-xl border bg-[#08080A] px-4 py-3.5 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                        errors.phone
                          ? 'border-red-500/70 focus:border-red-400'
                          : 'border-[#272730] focus:border-[#C9A45C]'
                      }`}
                    />
                    {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                      Preferred Salon
                    </label>
                    <select
                      value={form.gallery}
                      onChange={(e) => setForm({ ...form, gallery: e.target.value })}
                      className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-4 py-3.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
                    >
                      <option>Beverly Hills Flagship</option>
                      <option>Manhattan Tribeca Atelier</option>
                      <option>Miami Design District Salon</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                    Selected Vehicle
                  </label>
                  <select
                    value={form.selectedCarId}
                    onChange={(e) => setForm({ ...form, selectedCarId: e.target.value })}
                    className="w-full rounded-xl border border-[#272730] bg-[#08080A] px-4 py-3.5 text-sm text-[#F5F5F2] outline-none transition focus:border-[#C9A45C]"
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
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder="Share your preferred vehicle, viewing dates, or delivery requirements..."
                    className={`w-full resize-none rounded-xl border bg-[#08080A] px-4 py-3.5 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none transition ${
                      errors.message
                        ? 'border-red-500/70 focus:border-red-400'
                        : 'border-[#272730] focus:border-[#C9A45C]'
                    }`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                </div>

                <div className="flex flex-col-reverse items-center justify-between gap-4 pt-2 sm:flex-row">
                  <span className="flex items-center gap-2 text-xs text-[#A3A3AD]">
                    <ShieldCheck className="h-4 w-4 text-[#C9A45C]" />
                    Strictly confidential client handling
                  </span>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785] sm:w-auto"
                  >
                    <span>Dispatch Inquiry</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Direct Channels & Salons */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#C9A45C]/35 bg-[#121216] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A45C]">
                Direct Concierge Line
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <p className="flex items-center gap-3 text-[#F5F5F2]">
                  <Phone className="h-4 w-4 text-[#C9A45C]" />
                  <span>+1 (800) 555-0199 (24/7 Collector Desk)</span>
                </p>
                <p className="flex items-center gap-3 text-[#F5F5F2]">
                  <Mail className="h-4 w-4 text-[#C9A45C]" />
                  <span>concierge@aureliamotors.example</span>
                </p>
              </div>
              <a
                href={buildWhatsAppUrl({ vehicle: selectedVehicle })}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp Concierge</span>
              </a>
            </div>

            {locations.map((loc) => (
              <div
                key={loc.city}
                className="rounded-2xl border border-[#272730] bg-[#121216] p-6 transition hover:border-[#C9A45C]/45"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                    {loc.city}
                  </h3>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A45C]">
                    {loc.label}
                  </span>
                </div>
                <p className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-[#A3A3AD]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
                  <span>{loc.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2.5 text-xs text-[#F5F5F2]">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" />
                  <span>{loc.phone}</span>
                </p>
                <p className="mt-2 flex items-center gap-2.5 text-xs text-[#A3A3AD]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" />
                  <span>{loc.hours}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Local Inquiries History */}
        {inquiries.length > 0 && (
          <div className="mt-16 rounded-3xl border border-[#272730] bg-[#121216] p-7 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#272730] pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C9A45C]">
                  Saved Locally
                </p>
                <h3 className="mt-1 font-[var(--font-display)] text-2xl font-medium text-[#F5F5F2]">
                  Your Recent Dispatches ({inquiries.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={clearInquiries}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#272730] bg-[#08080A] px-4 py-2 text-xs font-medium text-[#A3A3AD] transition hover:border-red-500/50 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear History</span>
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-2xl border border-[#272730] bg-[#08080A] p-5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">
                      {inq.id} · {inq.gallery}
                    </span>
                    <span className="text-[#A3A3AD]">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#F5F5F2]">{inq.selectedCar}</p>
                  <p className="mt-1 text-[#A3A3AD]">
                    {inq.name} · {inq.email} · {inq.phone}
                  </p>
                  <p className="mt-3 line-clamp-2 leading-relaxed text-[#A3A3AD]">{inq.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
