import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cursosApi } from '../api/cursos';
import { inscripcionesApi } from '../api/inscripciones';
import { Cargando } from '../components/Estado';
import './Dashboard.css';

export function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [cursos, setCursos] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    async function cargar() {
      try {
        const [cursosData, inscripcionesData] = await Promise.all([
          cursosApi.listar(),
          inscripcionesApi.listar(),
        ]);
        if (activo) {
          setCursos(cursosData || []);
          setInscripciones(inscripcionesData || []);
        }
      } catch {
        // Errores de carga se ignoran en el dashboard; las páginas detalladas los muestran
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, []);

  if (cargando) return <Cargando texto="Preparando tu dashboard…" />;

  const activas = inscripciones.filter((i) => i.estado === 'activa').length;
  const completadas = inscripciones.filter((i) => i.estado === 'completada').length;

  return (
    <div className="dashboard">
      <div className="encabezado-pagina">
        <div>
          <div className="encabezado-pagina__eyebrow">Dashboard</div>
          <h1 className="encabezado-pagina__titulo">Hola, {user?.username} 👋</h1>
          <p className="encabezado-pagina__subtitulo">
            {isAdmin
              ? 'Gestiona el catálogo de cursos y revisa el avance de los estudiantes.'
              : 'Este es tu punto de partida para seguir aprendiendo.'}
          </p>
        </div>
      </div>

      <div className="dashboard__grid">
        <div className="tarjeta-metric tarjeta-metric--accent">
          <div className="tarjeta-metric__valor">{cursos.length}</div>
          <div className="tarjeta-metric__label">Cursos disponibles</div>
        </div>

        {isAdmin ? (
          <div className="tarjeta-metric">
            <div className="tarjeta-metric__valor">{inscripciones.length}</div>
            <div className="tarjeta-metric__label">Inscripciones totales</div>
          </div>
        ) : (
          <>
            <div className="tarjeta-metric">
              <div className="tarjeta-metric__valor">{activas}</div>
              <div className="tarjeta-metric__label">Cursos en curso</div>
            </div>
            <div className="tarjeta-metric">
              <div className="tarjeta-metric__valor">{completadas}</div>
              <div className="tarjeta-metric__label">Cursos completados</div>
            </div>
          </>
        )}
      </div>

      <div className="dashboard__accesos">
        <h2>Accesos rápidos</h2>
        <div className="accesos-rapidos">
          <Link to="/cursos" className="acceso-rapido">
            <div className="acceso-rapido__titulo">Explorar cursos</div>
            <div className="acceso-rapido__texto">Ver el catálogo completo y sus módulos.</div>
          </Link>
          {isAdmin ? (
            <Link to="/instructores" className="acceso-rapido">
              <div className="acceso-rapido__titulo">Gestionar instructores</div>
              <div className="acceso-rapido__texto">Crear, editar o eliminar instructores.</div>
            </Link>
          ) : (
            <Link to="/inscripciones" className="acceso-rapido">
              <div className="acceso-rapido__titulo">Mi progreso</div>
              <div className="acceso-rapido__texto">Revisa el avance de tus inscripciones.</div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
