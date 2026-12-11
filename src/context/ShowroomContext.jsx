import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { vehicles as initialVehicles } from '../data/vehicles';
import { sampleInquiries } from '../data/showroom';
import { ADMIN_DEMO_CREDENTIALS, ADMIN_SESSION_KEY } from '../config/adminAuth';

const ShowroomContext = createContext(null);

const INVENTORY_STORAGE_KEY = 'aurelia_motors_inventory';
const FAVORITES_STORAGE_KEY = 'aurelia_motors_favorites';
const INQUIRIES_STORAGE_KEY = 'aurelia_motors_inquiries';
const DEFAULT_FAVORITES = ['porsche-911-gt3-rs-2025', 'rolls-royce-spectre-2025'];

function loadStoredJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function ShowroomProvider({ children }) {
  const [vehicles, setVehicles] = useState(() => {
    const stored = loadStoredJson(INVENTORY_STORAGE_KEY, null);
    if (Array.isArray(stored) && stored.length > 0) {
      return stored.map((car) => ({
        status: 'Available',
        ...car,
      }));
    }
    return initialVehicles;
  });

  const [favorites, setFavorites] = useState(() =>
    loadStoredJson(FAVORITES_STORAGE_KEY, DEFAULT_FAVORITES)
  );

  const [inquiries, setInquiries] = useState(() => {
    const stored = loadStoredJson(INQUIRIES_STORAGE_KEY, null);
    if (Array.isArray(stored)) return stored;
    return sampleInquiries;
  });

  const [adminUser, setAdminUser] = useState(() => loadStoredJson(ADMIN_SESSION_KEY, null));
  const [toasts, setToasts] = useState([]);
  const [inquiryState, setInquiryState] = useState({
    open: false,
    vehicle: null,
  });

  useEffect(() => {
    try {
      localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(vehicles));
    } catch {
      // Ignore quota errors
    }
  }, [vehicles]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage errors
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      if (adminUser) {
        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
      } else {
        localStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [adminUser]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ type = 'info', title, message, duration = 3600 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  // Favorites Actions
  const toggleFavorite = useCallback(
    (vehicleId) => {
      const car = vehicles.find((v) => v.id === vehicleId);
      const carLabel = car ? `${car.year} ${car.brand} ${car.model}` : 'Vehicle';

      setFavorites((prev) => {
        const exists = prev.includes(vehicleId);
        const next = exists ? prev.filter((id) => id !== vehicleId) : [...prev, vehicleId];

        addToast({
          type: exists ? 'info' : 'success',
          title: exists ? 'Removed From Favorites' : 'Saved To Favorites',
          message: exists
            ? `${carLabel} was removed from your shortlist.`
            : `${carLabel} has been saved to your shortlist.`,
        });

        return next;
      });
    },
    [addToast, vehicles]
  );

  const isFavorite = useCallback((vehicleId) => favorites.includes(vehicleId), [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    addToast({
      type: 'info',
      title: 'Shortlist Cleared',
      message: 'All saved motorcars have been removed from your favorites.',
    });
  }, [addToast]);

  // Inventory CRUD Actions (Admin)
  const addVehicle = useCallback(
    (vehicleData) => {
      const slugBase = `${vehicleData.brand}-${vehicleData.model}-${vehicleData.year}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const newVehicle = {
        ...vehicleData,
        id: `${slugBase}-${Date.now().toString().slice(-4)}`,
      };
      setVehicles((prev) => [newVehicle, ...prev]);
      addToast({
        type: 'success',
        title: 'Vehicle Added',
        message: `${newVehicle.year} ${newVehicle.brand} ${newVehicle.model} is now live in the showroom.`,
      });
      return newVehicle;
    },
    [addToast]
  );

  const updateVehicle = useCallback(
    (vehicleId, updates) => {
      setVehicles((prev) =>
        prev.map((car) => (car.id === vehicleId ? { ...car, ...updates } : car))
      );
      addToast({
        type: 'success',
        title: 'Vehicle Updated',
        message: 'Changes have been saved to local showroom inventory.',
      });
    },
    [addToast]
  );

  const deleteVehicle = useCallback(
    (vehicleId) => {
      const target = vehicles.find((v) => v.id === vehicleId);
      setVehicles((prev) => prev.filter((car) => car.id !== vehicleId));
      setFavorites((prev) => prev.filter((id) => id !== vehicleId));
      addToast({
        type: 'info',
        title: 'Vehicle Deleted',
        message: target
          ? `${target.year} ${target.brand} ${target.model} was removed from inventory.`
          : 'Vehicle removed from inventory.',
      });
    },
    [addToast, vehicles]
  );

  const toggleVehicleStatus = useCallback(
    (vehicleId) => {
      const target = vehicles.find((v) => v.id === vehicleId);
      if (!target) return;
      const nextStatus = target.status === 'Sold' ? 'Available' : 'Sold';
      setVehicles((prev) =>
        prev.map((car) => (car.id === vehicleId ? { ...car, status: nextStatus } : car))
      );
      addToast({
        type: 'success',
        title: `Marked ${nextStatus}`,
        message: `${target.brand} ${target.model} is now ${nextStatus}.`,
      });
    },
    [addToast, vehicles]
  );

  const toggleVehicleFeatured = useCallback(
    (vehicleId) => {
      const target = vehicles.find((v) => v.id === vehicleId);
      if (!target) return;
      const nextFeatured = !target.featured;
      setVehicles((prev) =>
        prev.map((car) => (car.id === vehicleId ? { ...car, featured: nextFeatured } : car))
      );
      addToast({
        type: 'info',
        title: nextFeatured ? 'Added to Featured' : 'Removed from Featured',
        message: `${target.brand} ${target.model} featured status updated.`,
      });
    },
    [addToast, vehicles]
  );

  // Inquiry Actions
  const saveInquiry = useCallback((inquiryPayload) => {
    const record = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'New',
      ...inquiryPayload,
    };
    setInquiries((prev) => [record, ...prev]);
    return record;
  }, []);

  const updateInquiryStatus = useCallback(
    (inquiryId, status) => {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === inquiryId ? { ...inq, status } : inq))
      );
      addToast({
        type: 'success',
        title: 'Inquiry Status Updated',
        message: `Reference ${inquiryId} marked as ${status}.`,
      });
    },
    [addToast]
  );

  const deleteInquiry = useCallback(
    (inquiryId) => {
      setInquiries((prev) => prev.filter((inq) => inq.id !== inquiryId));
      addToast({
        type: 'info',
        title: 'Inquiry Deleted',
        message: `Inquiry ${inquiryId} has been removed.`,
      });
    },
    [addToast]
  );

  const clearInquiries = useCallback(() => {
    setInquiries([]);
    addToast({
      type: 'info',
      title: 'Inquiry History Cleared',
      message: 'Saved local inquiries have been cleared.',
    });
  }, [addToast]);

  // Admin Auth Actions (Demo Frontend Only)
  const loginAdmin = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (
        normalizedEmail === ADMIN_DEMO_CREDENTIALS.email.toLowerCase() &&
        password === ADMIN_DEMO_CREDENTIALS.password
      ) {
        const session = {
          email: ADMIN_DEMO_CREDENTIALS.email,
          name: ADMIN_DEMO_CREDENTIALS.name,
          role: ADMIN_DEMO_CREDENTIALS.role,
          loggedInAt: new Date().toISOString(),
        };
        setAdminUser(session);
        addToast({
          type: 'success',
          title: 'Welcome Back',
          message: `Signed in as ${session.name} (${session.role}).`,
        });
        return { ok: true, session };
      }

      addToast({
        type: 'error',
        title: 'Authentication Failed',
        message: 'Invalid demo email or password. Use the demo credentials shown on screen.',
      });
      return { ok: false, error: 'Invalid demo credentials.' };
    },
    [addToast]
  );

  const logoutAdmin = useCallback(() => {
    setAdminUser(null);
    addToast({
      type: 'info',
      title: 'Signed Out',
      message: 'You have exited the Aurelia Admin Portal.',
    });
  }, [addToast]);

  // Reset Demo Data
  const resetDemoData = useCallback(() => {
    setVehicles(initialVehicles);
    setInquiries(sampleInquiries);
    setFavorites(DEFAULT_FAVORITES);
    addToast({
      type: 'success',
      title: 'Demo Data Restored',
      message: 'Inventory, inquiries, and favorites have been reset to factory demo state.',
    });
  }, [addToast]);

  const openInquiry = useCallback((vehicle = null) => {
    setInquiryState({ open: true, vehicle });
  }, []);

  const closeInquiry = useCallback(() => {
    setInquiryState({ open: false, vehicle: null });
  }, []);

  return (
    <ShowroomContext.Provider
      value={{
        vehicles,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        toggleVehicleStatus,
        toggleVehicleFeatured,
        favorites,
        toggleFavorite,
        isFavorite,
        clearFavorites,
        inquiries,
        saveInquiry,
        updateInquiryStatus,
        deleteInquiry,
        clearInquiries,
        adminUser,
        loginAdmin,
        logoutAdmin,
        resetDemoData,
        toasts,
        addToast,
        removeToast,
        inquiryState,
        openInquiry,
        closeInquiry,
      }}
    >
      {children}
    </ShowroomContext.Provider>
  );
}

export function useShowroom() {
  const ctx = useContext(ShowroomContext);
  if (!ctx) {
    throw new Error('useShowroom must be used inside ShowroomProvider');
  }
  return ctx;
}
