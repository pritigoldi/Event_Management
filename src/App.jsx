import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Events from './pages/Events.jsx';
import EventDetail from './pages/EventDetail.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home.jsx';
import MyRegistrations from './pages/MyRegistrations.jsx';
import AdminEventForm from './pages/AdminEventForm.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import NavBar from './components/NavBar.jsx';
import Footer from './components/Footer.jsx';
import AdminDashboardMUI from './pages/AdminDashboardMUI.jsx';
import VendorRoute from "./components/vendorRoute.jsx";
import VendorDashboard from './pages/VendorDashboard.jsx';
import VendorMain from './pages/VendorMain.jsx';
import VendorItems from './pages/VendorItems.jsx';
import VendorAddItem from './pages/VendorAddItem.jsx';
import VendorTransactions from './pages/VendorTransactions.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <NavBar />
      <div className="flex-1">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/me/registrations"
          element={
            <ProtectedRoute>
              <MyRegistrations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboardMUI />
            </AdminRoute>
          }
        />
        <Route
          path="/vendor"
          element={
            <VendorRoute>
              <VendorDashboard />
            </VendorRoute>
          }
        >
          <Route index element={<VendorMain />} />
          <Route path="items" element={<VendorItems />} />
          <Route path="items/new" element={<VendorAddItem />} />
          <Route path="transactions" element={<VendorTransactions />} />
        </Route>
        <Route
          path="/admin/events/new"
          element={
            <AdminRoute>
              <AdminEventForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/events/:id/edit"
          element={
            <AdminRoute>
              <AdminEventForm />
            </AdminRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </div>
      <Footer />
    </div>
  );
}


