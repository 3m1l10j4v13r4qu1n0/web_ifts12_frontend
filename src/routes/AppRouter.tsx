import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AdminLoginPage from '../pages/AdminLoginPage';
import AdminPanelPage from '../pages/AdminPanelPage';
import BusquedaPage from '../pages/BusquedaPage';
import CarreraDetallePage from '../pages/CarreraDetallePage';
import CarrerasPage from '../pages/CarrerasPage';
import ContactoPage from '../pages/ContactoPage';
import DocentesPage from '../pages/DocentesPage';
import EstudiantesPage from '../pages/EstudiantesPage';
import FaqPage from '../pages/FaqPage';
import GraduadosPage from '../pages/GraduadosPage';
import HomePage from '../pages/HomePage';
import IngresantesPage from '../pages/IngresantesPage';
import InstitucionalPage from '../pages/InstitucionalPage';
import NotaCompletaPage from '../pages/NotaCompletaPage';
import NoticiasPage from '../pages/NoticiasPage';
import PaginaNoEncontrada from '../pages/PaginaNoEncontrada';
import PrivacidadPage from '../pages/PrivacidadPage';
import TutoriasPage from '../pages/TutoriasPage';
import ProtectedRoute from './ProtectedRoute';

/** La sección se llama «Alumnos» (16/11); los enlaces viejos a /estudiantes siguen andando. */
function RedirigirAAlumnos() {
  const { hash, search } = useLocation();
  return <Navigate to={{ pathname: '/alumnos', search, hash }} replace />;
}

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/buscar" element={<BusquedaPage />} />
      <Route path="/carreras" element={<CarrerasPage />} />
      <Route path="/carreras/:id" element={<CarreraDetallePage />} />
      <Route path="/ingresantes" element={<IngresantesPage />} />
      <Route path="/alumnos" element={<EstudiantesPage />} />
      <Route path="/estudiantes" element={<RedirigirAAlumnos />} />
      <Route path="/docentes" element={<DocentesPage />} />
      <Route path="/graduados" element={<GraduadosPage />} />
      <Route path="/egresados" element={<Navigate to="/graduados" replace />} />
      <Route path="/tutorias" element={<TutoriasPage />} />
      <Route path="/institucional" element={<InstitucionalPage />} />
      <Route path="/noticias" element={<NoticiasPage />} />
      <Route path="/noticias/:id" element={<NotaCompletaPage />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/contacto" element={<ContactoPage />} />
      <Route path="/privacidad" element={<PrivacidadPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminPanelPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<PaginaNoEncontrada />} />
    </Routes>
  );
}

export default AppRouter;
