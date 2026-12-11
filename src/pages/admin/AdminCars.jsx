import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  Plus,
  Search,
  Sparkles,
  Tag,
  Trash2,
} from 'lucide-react';
import { formatPrice } from '../../data/vehicles';
import { useShowroom } from '../../context/ShowroomContext';
import CarFormModal from '../../components/admin/CarFormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

export default function AdminCars() {
  const {
    vehicles,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    toggleVehicleStatus,
    toggleVehicleFeatured,
  } = useShowroom();

  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setEditingCar(null);
      setModalOpen(true);
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles.filter((car) => {
      if (statusFilter !== 'All' && (car.status || 'Available') !== statusFilter) return false;
      if (q) {
        const hay = `${car.brand} ${car.model} ${car.year} ${car.vin} ${car.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [vehicles, query, statusFilter]);

  const openCreateModal = () => {
    setEditingCar(null);
    setModalOpen(true);
  };

  const openEditModal = (car) => {
    setEditingCar(car);
    setModalOpen(true);
  };

  const handleSave = (payload) => {
    if (editingCar) {
      updateVehicle(editingCar.id, payload);
    } else {
      addVehicle(payload);
    }
    setModalOpen(false);
    setEditingCar(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A45C]">
            Fleet Administration
          </p>
          <h1 className="mt-1 font-[var(--font-display)] text-3xl font-medium text-[#F5F5F2] sm:text-4xl">
            Car Inventory Management
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#08080A] transition hover:bg-[#E2C785]"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Car</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#272730] bg-[#121216] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A45C]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand, model, VIN, or gallery..."
            className="w-full rounded-xl border border-[#272730] bg-[#08080A] py-2.5 pl-10 pr-4 text-sm text-[#F5F5F2] placeholder-[#5B5B66] outline-none focus:border-[#C9A45C]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Available', 'Sold'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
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

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#272730] bg-[#121216]">
        {filteredCars.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-[#272730] bg-[#08080A]/60 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3AD]">
                <tr>
                  <th className="px-5 py-4">Vehicle</th>
                  <th className="px-4 py-4">Price</th>
                  <th className="px-4 py-4">Specs</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Featured</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#272730]">
                {filteredCars.map((car) => {
                  const isSold = car.status === 'Sold';
                  return (
                    <tr key={car.id} className="transition hover:bg-[#1B1B22]/55">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={car.image}
                            alt={`${car.brand} ${car.model}`}
                            className="h-12 w-18 shrink-0 rounded-lg border border-[#272730] object-cover"
                          />
                          <div>
                            <p className="font-medium text-[#F5F5F2]">
                              {car.year} {car.brand} {car.model}
                            </p>
                            <p className="mt-0.5 text-xs text-[#A3A3AD]">
                              {car.location} · {car.mileage}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 font-semibold text-[#E2C785]">
                        {formatPrice(car.price)}
                      </td>

                      <td className="px-4 py-4 text-xs text-[#A3A3AD]">
                        <p className="text-[#F5F5F2]">{car.horsepower}</p>
                        <p>
                          {car.fuelType} · {car.transmissionType}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => toggleVehicleStatus(car.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                            isSold
                              ? 'border-red-500/40 bg-red-500/10 text-red-300 hover:bg-red-500/20'
                              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                          }`}
                        >
                          {isSold ? <Tag className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                          <span>{isSold ? 'Sold' : 'Available'}</span>
                        </button>
                      </td>

                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => toggleVehicleFeatured(car.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                            car.featured
                              ? 'border-[#C9A45C]/50 bg-[#C9A45C]/15 text-[#E2C785]'
                              : 'border-[#272730] bg-[#08080A] text-[#A3A3AD] hover:text-[#F5F5F2]'
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>{car.featured ? 'Featured' : 'Standard'}</span>
                        </button>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/inventory/${car.id}`}
                            title="View public listing"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#272730] bg-[#08080A] text-[#A3A3AD] transition hover:border-[#C9A45C] hover:text-[#E2C785]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            title="Edit car"
                            onClick={() => openEditModal(car)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#272730] bg-[#08080A] text-[#F5F5F2] transition hover:border-[#C9A45C] hover:text-[#E2C785]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Delete car"
                            onClick={() => setDeleteTarget(car)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/25 bg-red-500/5 text-red-300 transition hover:bg-red-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <p className="font-[var(--font-display)] text-2xl text-[#F5F5F2]">No Vehicles Found</p>
            <p className="mt-2 text-xs text-[#A3A3AD]">
              Try adjusting your search query or add a new vehicle to the showroom.
            </p>
          </div>
        )}
      </div>

      <CarFormModal
        open={modalOpen}
        initialCar={editingCar}
        onClose={() => {
          setModalOpen(false);
          setEditingCar(null);
        }}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Vehicle?"
        message={
          deleteTarget
            ? `Permanently remove the ${deleteTarget.year} ${deleteTarget.brand} ${deleteTarget.model} from showroom inventory?`
            : ''
        }
        confirmLabel="Delete Vehicle"
        variant="danger"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) deleteVehicle(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
