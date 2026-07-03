import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RutaProtegida } from './routes/RutaProtegida';
import { Layout } from './components/Layout';

import { LoginPage } from './pages/LoginPage';
import { RegistroPage } from './pages/RegistroPage';
import { DashboardPage } from './pages/DashboardPage';
import { CursosPage } from './pages/CursosPage';
import { CursoFormPage } from './pages/CursoFormPage';
import { CursoDetallePage } from './pages/CursoDetallePage';
import { ModuloFormPage } from './pages/ModuloFormPage';
import { InstructoresPage } from './pages/InstructoresPage';
import { InstructorFormPage } from './pages/InstructorFormPage';
import { InscripcionesPage } from './pages/InscripcionesPage';
import { NotFoundPage } from './pages/NotFoundPage';

import './styles/tokens.css';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegistroPage />} />

        {/* Rutas autenticadas (cualquier rol) */}
        <Route element={<RutaProtegida />}>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/cursos" element={<CursosPage />} />
            <Route path="/cursos/:id" element={<CursoDetallePage />} />
            <Route path="/inscripciones" element={<InscripcionesPage />} />

            {/* Rutas solo ADMIN */}
            <Route element={<RutaProtegida requireAdmin />}>
              <Route path="/cursos/nuevo" element={<CursoFormPage />} />
              <Route path="/cursos/:id/editar" element={<CursoFormPage />} />
              <Route path="/cursos/:id/modulos/nuevo" element={<ModuloFormPage />} />
              <Route path="/cursos/:id/modulos/:moduloId/editar" element={<ModuloFormPage />} />
              <Route path="/instructores" element={<InstructoresPage />} />
              <Route path="/instructores/nuevo" element={<InstructorFormPage />} />
              <Route path="/instructores/:id/editar" element={<InstructorFormPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}
