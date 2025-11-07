
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

export default function vendorRoute({ children }) {
  const { token, user } = useSelector((s) => s.auth);
  const location = useLocation();
  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (user?.role !== 'vendor') {
    return <Navigate to="/" replace />;
  }
  return children;
}
