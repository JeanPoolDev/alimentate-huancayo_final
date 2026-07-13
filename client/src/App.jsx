import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './utils/ProtectedRoute';
import RoleRoute from './utils/RoleRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AlimentosDisponibles from './pages/AlimentosDisponibles';
import MisAlimentos from './pages/MisAlimentos';
import AlimentoDetalle from './pages/AlimentoDetalle';
import AlimentoNuevo from './pages/AlimentoNuevo';
import AlimentoEditar from './pages/AlimentoEditar';
import MisSolicitudes from './pages/MisSolicitudes';
import SolicitudesRecibidas from './pages/SolicitudesRecibidas';
import Perfil from './pages/Perfil';
import AdminDashboard from './pages/admin/AdminDashboard';
import Usuarios from './pages/admin/Usuarios';
import Reportes from './pages/admin/Reportes';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/alimentos-disponibles" element={<AlimentosDisponibles />} />
          <Route path="/alimentos/:id" element={<AlimentoDetalle />} />

          {/* Protegidas — cualquier usuario autenticado */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/perfil" element={<Perfil />} />
          </Route>

          {/* Solo donantes */}
          <Route element={<RoleRoute roles={['donante', 'admin']} />}>
            <Route path="/mis-alimentos" element={<MisAlimentos />} />
            <Route path="/alimentos/nuevo" element={<AlimentoNuevo />} />
            <Route path="/alimentos/:id/editar" element={<AlimentoEditar />} />
            <Route path="/solicitudes-recibidas" element={<SolicitudesRecibidas />} />
          </Route>

          {/* Solo receptores */}
          <Route element={<RoleRoute roles={['receptor']} />}>
            <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
          </Route>

          {/* Solo admin */}
          <Route element={<RoleRoute roles={['admin']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/usuarios" element={<Usuarios />} />
            <Route path="/admin/reportes" element={<Reportes />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
