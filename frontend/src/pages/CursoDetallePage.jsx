import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cursosApi } from '../api/cursos';
import { modulosApi } from '../api/modulos';
import { Cargando, EstadoVacio, Alerta } from '../components/Estado';
import { ModalConfirmacion } from '../components/Modal';
import './CursoDetalle.css';

export function CursoDetallePage() {
  const { id } = useParams();
  const { isAdmin } = useAuth();

  const [curso, setCurso] = useState(null);
  const [modulos, setModulos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [moduloAEliminar, setModuloAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  async function cargarDatos() {
    setCargando(true);
    setError('');
    try {
      const [cursoData, modulosData] = await Promise.all([
        cursosApi.buscarPorId(id),
        modulosApi.listarPorCurso(id),
      ]);
      setCurso(cursoData);
      setModulos(modulosData || []);
    } catch (err) {
      setError(err.message || 'No se pudo cargar el curso.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleEliminarModulo() {
    if (!moduloAEliminar) return;
    setEliminando(true);
    try {
      await modulosApi.eliminar(moduloAEliminar.id);
      setModulos((prev) => prev.filter((m) => m.id !== moduloAEliminar.id));
      setModuloAEliminar(null);
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el módulo.');
      setModuloAEliminar(null);
    } finally {
      setEliminando(false);
    }
  }

  if (cargando) return <Cargando texto="Cargando curso…" />;
  if (!curso) return <Alerta tipo="error">{error || 'Curso no encontrado.'}</Alerta>;

  const modulosOrdenados = [...modulos].sort((a, b) => a.orden - b.orden);

  return (
    <div>
      <Link to="/cursos" style={{ fontSize: '0.85rem' }}>← Volver al catálogo</Link>

      <div className="curso-detalle__cabecera" style={{ marginTop: '1rem' }}>
        <h1 className="encabezado-pagina__titulo">{curso.titulo}</h1>
        <div className="curso-detalle__instructor">{curso.instructorNombre}</div>
        <p className="curso-detalle__descripcion">{curso.descripcion || 'Sin descripción.'}</p>
        <div className="curso-detalle__meta">
          <span>⏱ {curso.duracion} horas</span>
          <span>💰 ${Number(curso.precio).toLocaleString('es-CL')}</span>
          <span>📦 {modulosOrdenados.length} módulos</span>
        </div>
      </div>

      <Alerta tipo="error">{error}</Alerta>

      <div className="encabezado-pagina">
        <h2 style={{ fontSize: '1.2rem' }}>Módulos</h2>
        {isAdmin && (
          <Link to={`/cursos/${id}/modulos/nuevo`} className="boton boton--primario boton--sm">
            + Nuevo módulo
          </Link>
        )}
      </div>

      {modulosOrdenados.length === 0 ? (
        <EstadoVacio
          icono="🎬"
          titulo="Este curso aún no tiene módulos"
          texto={isAdmin ? 'Agrega el primer módulo para estructurar el curso.' : 'Vuelve pronto, el contenido está en preparación.'}
        />
      ) : (
        <div className="modulos-lista">
          {modulosOrdenados.map((modulo) => (
            <div className="modulo-item" key={modulo.id}>
              <span className="modulo-item__numero">{String(modulo.orden).padStart(2, '0')}</span>
              <div className="modulo-item__info">
                <div className="modulo-item__titulo">{modulo.titulo}</div>
                {modulo.urlVideo && <div className="modulo-item__video">🔗 {modulo.urlVideo}</div>}
              </div>
              {isAdmin && (
                <div className="modulo-item__acciones">
                  <Link
                    to={`/cursos/${id}/modulos/${modulo.id}/editar`}
                    className="boton boton--sm boton--secundario"
                  >
                    Editar
                  </Link>
                  <button
                    className="boton boton--sm boton--peligro"
                    onClick={() => setModuloAEliminar(modulo)}
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {moduloAEliminar && (
        <ModalConfirmacion
          titulo="Eliminar módulo"
          mensaje={`¿Seguro que quieres eliminar "${moduloAEliminar.titulo}"?`}
          onConfirmar={handleEliminarModulo}
          onCancelar={() => setModuloAEliminar(null)}
          confirmando={eliminando}
        />
      )}
    </div>
  );
}
