import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { ShowroomProvider } from './context/ShowroomContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import ToastContainer from './components/ToastContainer';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';
import AdminLayout from './components/admin/AdminLayout';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import CarDetails from './pages/CarDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Favorites from './pages/Favorites';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCars from './pages/admin/AdminCars';
import AdminInquiries from './pages/admin/AdminInquiries';

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#08080A] text-[#F5F5F2]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <InquiryModal />
    </div>
  );
}

export default function App() {
  return (
    <ShowroomProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Showroom Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/inventory/:id" element={<CarDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/favorites" element={<Favorites />} />
          </Route>

          {/* Admin Auth Route */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Admin Dashboard Routes */}
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="cars" element={<AdminCars />} />
              <Route path="inquiries" element={<AdminInquiries />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route element={<PublicLayout />}>
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </ShowroomProvider>
  );
}
