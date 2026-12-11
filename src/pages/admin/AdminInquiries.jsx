import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Mail, MessageCircle, Phone, Search, Trash2, X } from 'lucide-react';
import { useShowroom } from '../../context/ShowroomContext';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

const INQUIRY_STATUSES = ['New', 'In Review', 'Scheduled', 'Completed'];

const statusStyleMap = {
  New: 'border-[#C9A45C]/50 bg-[#C9A45C]/15 text-[#E2C785]',
  'In Review': 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  Scheduled: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  Completed: 'border-[#272730] bg-[#1B1B22] text-[#A3A3AD]',
};

export default function AdminInquiries() {
  const { inquiries, vehicles, updateInquiryStatus, deleteInquiry } = useShowroom();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredInquiries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (statusFilter !== 'All' && (inq.status || 'New') !== statusFilter) return false;
      if (q) {
        const hay = `${inq.id} ${inq.name} ${inq.email} ${inq.phone} ${inq.selectedCar} ${inq.gallery} ${inq.message}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, query, statusFilter]);

  const activeCar = selectedInquiry?.selectedCarId
    ? vehicles.find((v) => v.id === selectedInquiry.selectedCarId) || null
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
          Client Concierge Queue
        </p>
        <h1 className="mt-1 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2] sm:text-4xl">
          Customer Inquiries
        </h1>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#272730] bg-[#121216] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A45C]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer, email, reference ID, or car..."
            className="w-full rounded-xl border border-[#272730] bg-[#08080A] py-2.5 pl-10 pr-4 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none focus:border-[#C9A45C]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', ...INQUIRY_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                statusFilter === st
                  ? 'bg-[#C9A45C] text-[#08080A]'
                  : 'border border-[#272730] bg-[#08080A] text-[#A3A3AD] hover:text-[#F5F5F2]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="overflow-hidden rounded-2xl border border-[#272730] bg-[#121216]">
        {filteredInquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-[#272730] bg-[#08080A]/60 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                <tr>
                  <th className="px-5 py-4">Client</th>
                  <th className="px-4 py-4">Motorcar & Salon</th>
                  <th className="px-4 py-4">Received</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#272730]">
                {filteredInquiries.map((inq) => (
                  <tr key={inq.id} className="transition hover:bg-[#1B1B22]/55">
                    <td className="px-5 py-4">
                      <p className="font-medium text-[#F5F5F2]">{inq.name}</p>
                      <p className="mt-0.5 text-xs text-[#A3A3AD]">
                        {inq.email} · {inq.phone}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#C9A45C]">{inq.id}</p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-medium text-[#E2C785]">{inq.selectedCar}</p>
                      <p className="mt-0.5 text-xs text-[#A3A3AD]">{inq.gallery}</p>
                    </td>

                    <td className="px-4 py-4 text-xs text-[#A3A3AD]">
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </td>

                    <td className="px-4 py-4">
                      <select
                        aria-label={`Change status for ${inq.name}`}
                        value={inq.status || 'New'}
                        onChange={(e) => updateInquiryStatus(inq.id, e.target.value)}
                        className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] outline-none transition ${
                          statusStyleMap[inq.status] || statusStyleMap.New
                        }`}
                      >
                        {INQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-[#121216] text-[#F5F5F2]">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          title="View inquiry details"
                          onClick={() => setSelectedInquiry(inq)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#272730] bg-[#08080A] px-3 py-1.5 text-xs font-medium text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#E2C785]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Details</span>
                        </button>
                        <button
                          type="button"
                          title="Delete inquiry"
                          onClick={() => setDeleteTarget(inq)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/25 bg-red-500/5 text-red-300 transition hover:bg-red-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <p className="font-[var(--font-display)] text-2xl text-[#F5F5F2]">No Inquiries Found</p>
            <p className="mt-2 text-xs text-[#A3A3AD]">
              {inquiries.length === 0
                ? 'Customer inquiries submitted through the showroom will appear here.'
                : 'Try adjusting your search or status filter.'}
            </p>
          </div>
        )}
      </div>

      {/* Inquiry Details Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInquiry(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl border border-[#C9A45C]/35 bg-[#121216] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close inquiry details"
                onClick={() => setSelectedInquiry(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#272730] bg-[#08080A] text-[#A3A3AD] hover:text-[#F5F5F2]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A45C]">
                Inquiry Brief · {selectedInquiry.id}
              </p>
              <h2 className="mt-1 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2]">
                {selectedInquiry.name}
              </h2>

              <div className="mt-5 grid gap-3 rounded-2xl border border-[#272730] bg-[#08080A] p-4 text-xs sm:grid-cols-2">
                <p className="flex items-center gap-2 text-[#F5F5F2]">
                  <Mail className="h-3.5 w-3.5 text-[#C9A45C]" />
                  <span>{selectedInquiry.email}</span>
                </p>
                <p className="flex items-center gap-2 text-[#F5F5F2]">
                  <Phone className="h-3.5 w-3.5 text-[#C9A45C]" />
                  <span>{selectedInquiry.phone}</span>
                </p>
                <p className="text-[#A3A3AD]">
                  Vehicle: <strong className="text-[#E2C785]">{selectedInquiry.selectedCar}</strong>
                </p>
                <p className="text-[#A3A3AD]">
                  Gallery: <strong className="text-[#F5F5F2]">{selectedInquiry.gallery}</strong>
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-[#272730] bg-[#08080A] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                  Client Message
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5F2]">
                  {selectedInquiry.message}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#A3A3AD]">Status:</span>
                  <select
                    value={selectedInquiry.status || 'New'}
                    onChange={(e) => {
                      const next = e.target.value;
                      updateInquiryStatus(selectedInquiry.id, next);
                      setSelectedInquiry((prev) => ({ ...prev, status: next }));
                    }}
                    className="rounded-full border border-[#272730] bg-[#08080A] px-3.5 py-1.5 text-xs font-semibold text-[#F5F5F2] outline-none focus:border-[#C9A45C]"
                  >
                    {INQUIRY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <a
                  href={buildWhatsAppUrl({
                    vehicle: activeCar,
                    customMessage: `Following up with ${selectedInquiry.name} regarding ${selectedInquiry.selectedCar}.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300 transition hover:bg-emerald-500 hover:text-[#08080A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Reply via WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Inquiry?"
        message={
          deleteTarget
            ? `Permanently delete inquiry ${deleteTarget.id} from ${deleteTarget.name}?`
            : ''
        }
        confirmLabel="Delete Inquiry"
        variant="danger"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteInquiry(deleteTarget.id);
            if (selectedInquiry?.id === deleteTarget.id) setSelectedInquiry(null);
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
