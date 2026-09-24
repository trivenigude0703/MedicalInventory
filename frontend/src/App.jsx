import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MedicineList from './pages/MedicineList';
import MedicineForm from './pages/MedicineForm';
import StockManage from './pages/StockManage';
import ExpiryManage from './pages/ExpiryManage';
import SupplierManage from './pages/SupplierManage';
import SupplierForm from './pages/SupplierForm';
import PurchaseOrder from './pages/PurchaseOrder';
import OrderForm from './pages/OrderForm';
import UserForm from './pages/UserForm';
import SalesRecord from './pages/SalesRecord';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import UserManage from './pages/UserManage';
import ActivityLogs from './pages/ActivityLogs';
import Settings from './pages/Settings';
import Help from './pages/Help';

function App() {
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* ── Public Routes ───────────────────────────────────── */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ── Protected Routes (any logged-in user) ───────────── */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard"         element={<Dashboard />} />
            <Route path="/medicines"          element={<MedicineList />} />
            <Route path="/medicines/add"      element={<MedicineForm />} />
            <Route path="/medicines/edit/:id" element={<MedicineForm />} />
            <Route path="/stock"              element={<StockManage />} />
            <Route path="/expiry"             element={<ExpiryManage />} />
            <Route path="/sales"              element={<SalesRecord />} />
            <Route path="/notifications"      element={<Notifications />} />
            <Route path="/settings"           element={<Settings />} />
            <Route path="/help"               element={<Help />} />
          </Route>
        </Route>

        {/* ── Admin-Only Routes ────────────────────────────────── */}
        <Route element={<ProtectedRoute adminOnly={true} />}>
          <Route element={<Layout />}>
            <Route path="/suppliers"          element={<SupplierManage />} />
            <Route path="/suppliers/add"      element={<SupplierForm />} />
            <Route path="/suppliers/edit/:id" element={<SupplierForm />} />
            <Route path="/orders"             element={<PurchaseOrder />} />
            <Route path="/orders/add"         element={<OrderForm />} />
            <Route path="/orders/edit/:id"    element={<OrderForm />} />
            <Route path="/reports"            element={<Reports />} />
            <Route path="/users"              element={<UserManage />} />
            <Route path="/users/add"          element={<UserForm />} />
            <Route path="/users/edit/:id"     element={<UserForm />} />
            <Route path="/logs"               element={<ActivityLogs />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
