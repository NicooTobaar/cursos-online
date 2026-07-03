import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { inscripcionesApi } from '../api/inscripciones';
import { Cargando, EstadoVacio, Alerta } from '../components/Estado';
import { ProgresoTrazo } from '../components/ProgresoTrazo';
import { ModalConfirmacion } from '../components/Modal';
import './Inscripciones.css';

const ESTADOS = ['activa', 'completada', 'cancelada'];

export function InscripcionesPage() {
  const { isAdmin } = useAuth();
  const [inscripciones, setInscripciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [guardandoId, setGuardandoId] = useState(null);
  const [aEliminar, setAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const data = await inscripcionesApi.listar();
      setInscripciones(data || []);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar las inscripciones.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function actualizarCampo(inscripcion, cambios) {
    setGuardandoId(inscripcion.id);
    setError('');
    try {
      const actualizada = await inscripcionesApi.actualizar(inscripcion.id, {
        estado: cambios.estado ?? inscripcion.estado,
        progreso: cambios.progreso ?? inscripcion.progreso,
      });
      setInscripciones((prev) => prev.map((i) => (i.id === inscripcion.id ? actualizada : i)));
    } catch (err) {
      setError(err.message || 'No se pudo actualizar la inscripción.');
    } finally {
      setGuardandoId(null);
    }
  }

  async function handleEliminar() {
    if (!aEliminar) return;
    setEliminando(true);
    try {
      await inscripcionesApi.eliminar(aEliminar.id);
      setInscripciones((prev) => prev.filter((i) => i.id !== aEliminar.id));
      setAEliminar(null);
    } catch (err) {
      setError(err.message || 'No se pudo eliminar la inscripción.');
      setAEliminar(null);
    } finally {
      setEliminando(false);
    }
  }

  if (cargando) return <Cargando texto="Cargando inscripciones…" />;

  return (
    <div>
      <div className="encabezado-pagina">
        <div>
          <div className="encabezado-pagina__eyebrow">{isAdmin ? 'Gestión' : 'Mi aprendizaje'}</div>
          <h1 className="encabezado-pagina__titulo">{isAdmin ? 'Inscripciones' : 'Mi progreso'}</h1>
          <p className="encabezado-pagina__subtitulo">
            {isAdmin
              ? 'Administra el estado y avance de todos los estudiantes.'
              : 'Revisa el avance de los cursos en los que estás inscrito.'}
          </p>
        </div>
      </div>

      <Alerta tipo="error">{error}</Alerta>

      {inscripciones.length === 0 ? (
        <EstadoVacio
          icono="🗒️"
          titulo="No hay inscripciones"
          texto={isAdmin ? 'Aún no hay estudiantes inscritos en ningún curso.' : 'Inscríbete en un curso desde el catálogo para comenzar.'}
        />
      ) : (
        <div className="inscripciones-lista">
          {inscripciones.map((inscripcion) => (
            <div className="inscripcion-item" key={inscripcion.id}>
              <ProgresoTrazo porcentaje={inscripcion.progreso} />

              <div className="inscripcion-item__info">
                <div className="inscripcion-item__curso">{inscripcion.cursoTitulo}</div>
                <div className="inscripcion-item__meta">
                  {isAdmin && <>{inscripcion.estudianteNombre} · </>}
                  Inscrito el {inscripcion.fechaInscripcion}
                </div>
              </div>

              {isAdmin ? (
                <div className="inscripcion-item__acciones">
                  <select
                    value={inscripcion.estado}
                    disabled={guardandoId === inscripcion.id}
                    onChange={(e) => actualizarCampo(inscripcion, { estado: e.target.value })}
                  >
                    {ESTADOS.map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={inscripcion.progreso}
                    disabled={guardandoId === inscripcion.id}
                    style={{ width: '70px', padding: '0.4rem', borderRadius: '6px', border: '1px solid var(--color-border)' }}
                    onChange={(e) => {
                      const valor = Math.max(0, Math.min(100, Number(e.target.value)));
                      setInscripciones((prev) =>
                        prev.map((i) => (i.id === inscripcion.id ? { ...i, progreso: valor } : i))
                      );
                    }}
                    onBlur={(e) => actualizarCampo(inscripcion, { progreso: Number(e.target.value) })}
                  />
                  <button
                    className="boton boton--sm boton--peligro"
                    onClick={() => setAEliminar(inscripcion)}
                  >
                    Eliminar
                  </button>
                </div>
              ) : (
                <span className={`badge-estado badge-estado--${inscripcion.estado}`}>
                  {inscripcion.estado}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {aEliminar && (
        <ModalConfirmacion
          titulo="Eliminar inscripción"
          mensaje={`¿Seguro que quieres eliminar la inscripción de "${aEliminar.estudianteNombre}" en "${aEliminar.cursoTitulo}"?`}
          onConfirmar={handleEliminar}
          onCancelar={() => setAEliminar(null)}
          confirmando={eliminando}
        />
      )}
    </div>
  );
}
