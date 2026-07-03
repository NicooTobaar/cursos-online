import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { instructoresApi } from '../api/instructores';
import { Cargando, EstadoVacio, Alerta } from '../components/Estado';
import { ModalConfirmacion } from '../components/Modal';
import './Instructores.css';

export function InstructoresPage() {
  const [instructores, setInstructores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [aEliminar, setAEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const data = await instructoresApi.listar();
      setInstructores(data || []);
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los instructores.');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function handleEliminar() {
    if (!aEliminar) return;
    setEliminando(true);
    try {
      await instructoresApi.eliminar(aEliminar.id);
      setInstructores((prev) => prev.filter((i) => i.id !== aEliminar.id));
      setAEliminar(null);
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el instructor. Verifica que no tenga cursos asociados.');
      setAEliminar(null);
    } finally {
      setEliminando(false);
    }
  }

  if (cargando) return <Cargando texto="Cargando instructores…" />;

  return (
    <div>
      <div className="encabezado-pagina">
        <div>
          <div className="encabezado-pagina__eyebrow">Equipo docente</div>
          <h1 className="encabezado-pagina__titulo">Instructores</h1>
        </div>
        <Link to="/instructores/nuevo" className="boton boton--primario boton--sm">
          + Nuevo instructor
        </Link>
      </div>

      <Alerta tipo="error">{error}</Alerta>

      {instructores.length === 0 ? (
        <EstadoVacio icono="🧑‍🏫" titulo="No hay instructores" texto="Crea el primero para poder asignar cursos." />
      ) : (
        <table className="instructores-tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Bio</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {instructores.map((instructor) => (
              <tr key={instructor.id}>
                <td>{instructor.nombreCompleto}</td>
                <td>{instructor.email}</td>
                <td>{instructor.bio || '—'}</td>
                <td className="acciones">
                  <Link to={`/instructores/${instructor.id}/editar`} className="boton boton--sm boton--secundario">
                    Editar
                  </Link>
                  <button className="boton boton--sm boton--peligro" onClick={() => setAEliminar(instructor)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {aEliminar && (
        <ModalConfirmacion
          titulo="Eliminar instructor"
          mensaje={`¿Seguro que quieres eliminar a "${aEliminar.nombreCompleto}"?`}
          onConfirmar={handleEliminar}
          onCancelar={() => setAEliminar(null)}
          confirmando={eliminando}
        />
      )}
    </div>
  );
}
