import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cursosApi } from '../api/cursos';
import { inscripcionesApi } from '../api/inscripciones';
import { Cargando, EstadoVacio, Alerta } from '../components/Estado';
import { ModalConfirmacion } from '../components/Modal';
import './Cursos.css';

export function CursosPage() {
  const { isAdmin } = useAuth();
  const [cursos, setCursos] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [cursoAEliminar, setCursoAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const [inscribiendoId, setInscribiendoId] = useState(null);

  async function cargarDatos() {
    setCargando(true);
    setError('');
    try {
      const cursosData = await cursosApi.listar();
      setCursos(cursosData || []);

      if (!isAdmin) {
        const inscripcionesData = await inscripcionesApi.listar();
        setInscripciones(inscripcionesData || []);
      }
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los cursos.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleEliminar() {
    if (!cursoAEliminar) return;
    setEliminando(true);
    try {
      await cursosApi.eliminar(cursoAEliminar.id);
      setCursos((prev) => prev.filter((c) => c.id !== cursoAEliminar.id));
      setCursoAEliminar(null);
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el curso.');
      setCursoAEliminar(null);
    } finally {
      setEliminando(false);
    }
  }

  async function handleInscribirse(cursoId) {
    setInscribiendoId(cursoId);
    setError('');
    setExito('');
    try {
      await inscripcionesApi.inscribirse(cursoId);
      setExito('Te inscribiste correctamente. Revisa tu progreso en "Mi progreso".');
      const inscripcionesData = await inscripcionesApi.listar();
      setInscripciones(inscripcionesData || []);
    } catch (err) {
      setError(err.message || 'No se pudo completar la inscripción.');
    } finally {
      setInscribiendoId(null);
    }
  }

  function yaInscrito(cursoId) {
    return inscripciones.some((i) => i.cursoId === cursoId && i.estado !== 'cancelada');
  }

  if (cargando) return <Cargando texto="Cargando catálogo de cursos…" />;

  return (
    <div>
      <div className="encabezado-pagina">
        <div>
          <div className="encabezado-pagina__eyebrow">Catálogo</div>
          <h1 className="encabezado-pagina__titulo">Cursos</h1>
          <p className="encabezado-pagina__subtitulo">
            {isAdmin
              ? 'Crea, edita y administra los cursos de la plataforma.'
              : 'Explora los cursos disponibles e inscríbete.'}
          </p>
        </div>
        {isAdmin && (
          <Link to="/cursos/nuevo" className="boton boton--primario boton--sm">
            + Nuevo curso
          </Link>
        )}
      </div>

      <Alerta tipo="error">{error}</Alerta>
      <Alerta tipo="exito">{exito}</Alerta>

      {cursos.length === 0 ? (
        <EstadoVacio
          icono="📚"
          titulo="Aún no hay cursos"
          texto={isAdmin ? 'Crea el primer curso para comenzar.' : 'Vuelve más tarde para ver el catálogo.'}
        />
      ) : (
        <div className="cursos-grid">
          {cursos.map((curso) => (
            <div className="tarjeta-curso" key={curso.id}>
              <h3 className="tarjeta-curso__titulo">{curso.titulo}</h3>
              <span className="tarjeta-curso__instructor">{curso.instructorNombre}</span>
              <p className="tarjeta-curso__descripcion">{curso.descripcion || 'Sin descripción.'}</p>
              <div className="tarjeta-curso__meta">
                <span>{curso.duracion} h · {curso.cantidadModulos} módulos</span>
                <span className="tarjeta-curso__precio">${Number(curso.precio).toLocaleString('es-CL')}</span>
              </div>

              <div className="tarjeta-curso__acciones">
                <Link to={`/cursos/${curso.id}`} className="boton boton--sm boton--secundario">
                  Ver módulos
                </Link>

                {isAdmin ? (
                  <>
                    <Link to={`/cursos/${curso.id}/editar`} className="boton boton--sm boton--secundario">
                      Editar
                    </Link>
                    <button
                      className="boton boton--sm boton--peligro"
                      onClick={() => setCursoAEliminar(curso)}
                    >
                      Eliminar
                    </button>
                  </>
                ) : (
                  <button
                    className="boton boton--sm boton--primario"
                    disabled={yaInscrito(curso.id) || inscribiendoId === curso.id}
                    onClick={() => handleInscribirse(curso.id)}
                  >
                    {yaInscrito(curso.id)
                      ? 'Ya inscrito'
                      : inscribiendoId === curso.id
                      ? 'Inscribiendo…'
                      : 'Inscribirme'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {cursoAEliminar && (
        <ModalConfirmacion
          titulo="Eliminar curso"
          mensaje={`¿Seguro que quieres eliminar "${cursoAEliminar.titulo}"? Esta acción no se puede deshacer.`}
          onConfirmar={handleEliminar}
          onCancelar={() => setCursoAEliminar(null)}
          confirmando={eliminando}
        />
      )}
    </div>
  );
}
