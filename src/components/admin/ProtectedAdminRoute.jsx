import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useShowroom } from '../../context/ShowroomContext';

export default function ProtectedAdminRoute() {
  const { adminUser } = useShowroom();
  const location = useLocation();

  if (!adminUser) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
