import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { cursosApi } from '../api/cursos';
import { instructoresApi } from '../api/instructores';
import { Alerta, Cargando } from '../components/Estado';
import '../styles/forms.css';

const FORM_VACIO = { titulo: '', descripcion: '', precio: '', duracion: '', instructorId: '' };

export function CursoFormPage() {
  const { id } = useParams();
  const esEdicion = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState(FORM_VACIO);
  const [instructores, setInstructores] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    async function cargar() {
      try {
        const instructoresData = await instructoresApi.listar();
        if (!activo) return;
        setInstructores(instructoresData || []);

        if (esEdicion) {
          const curso = await cursosApi.buscarPorId(id);
          if (!activo) return;
          setForm({
            titulo: curso.titulo,
            descripcion: curso.descripcion || '',
            precio: curso.precio,
            duracion: curso.duracion,
            instructorId: curso.instructorId,
          });
        } else if (instructoresData?.length) {
          setForm((prev) => ({ ...prev, instructorId: instructoresData[0].id }));
        }
      } catch (err) {
        if (activo) setError(err.message || 'No se pudo cargar el formulario.');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, [id, esEdicion]);

  function actualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function validar() {
    if (!form.titulo.trim()) return 'El título es obligatorio.';
    if (!form.precio || Number(form.precio) <= 0) return 'Ingresa un precio válido.';
    if (!form.duracion || Number(form.duracion) <= 0) return 'Ingresa una duración válida.';
    if (!form.instructorId) return 'Selecciona un instructor.';
    return '';
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mensajeValidacion = validar();
    if (mensajeValidacion) {
      setError(mensajeValidacion);
      return;
    }

    setError('');
    setGuardando(true);

    const payload = {
      titulo: form.titulo.trim(),
      descripcion: form.descripcion.trim(),
      precio: Number(form.precio),
      duracion: Number(form.duracion),
      instructorId: Number(form.instructorId),
    };

    try {
      if (esEdicion) {
        await cursosApi.editar(id, payload);
      } else {
        await cursosApi.crear(payload);
      }
      navigate('/cursos');
    } catch (err) {
      setError(err.message || 'No se pudo guardar el curso.');
    } finally {
      setGuardando(false);
    }
  }

  if (cargando) return <Cargando texto="Cargando formulario…" />;

  return (
    <div>
      <div className="encabezado-pagina">
        <div>
          <div className="encabezado-pagina__eyebrow">{esEdicion ? 'Editar' : 'Nuevo'}</div>
          <h1 className="encabezado-pagina__titulo">{esEdicion ? 'Editar curso' : 'Crear curso'}</h1>
        </div>
      </div>

      <Alerta tipo="error">{error}</Alerta>

      {instructores.length === 0 ? (
        <Alerta tipo="error">
          No hay instructores registrados. Crea uno primero en la sección "Instructores".
        </Alerta>
      ) : (
        <form className="form-tarjeta" onSubmit={handleSubmit} noValidate>
          <div className="campo">
            <label htmlFor="titulo">Título *</label>
            <input
              id="titulo"
              type="text"
              value={form.titulo}
              onChange={(e) => actualizar('titulo', e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="descripcion">Descripción</label>
            <textarea
              id="descripcion"
              rows={3}
              value={form.descripcion}
              onChange={(e) => actualizar('descripcion', e.target.value)}
            />
          </div>

          <div className="form-fila">
            <div className="campo">
              <label htmlFor="precio">Precio (CLP) *</label>
              <input
                id="precio"
                type="number"
                min="0"
                step="1"
                value={form.precio}
                onChange={(e) => actualizar('precio', e.target.value)}
              />
            </div>

            <div className="campo">
              <label htmlFor="duracion">Duración (horas) *</label>
              <input
                id="duracion"
                type="number"
                min="1"
                step="1"
                value={form.duracion}
                onChange={(e) => actualizar('duracion', e.target.value)}
              />
            </div>
          </div>

          <div className="campo">
            <label htmlFor="instructorId">Instructor *</label>
            <select
              id="instructorId"
              value={form.instructorId}
              onChange={(e) => actualizar('instructorId', e.target.value)}
            >
              {instructores.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {instructor.nombreCompleto}
                </option>
              ))}
            </select>
          </div>

          <div className="form-acciones">
            <button type="submit" className="boton boton--primario" disabled={guardando}>
              {guardando ? 'Guardando…' : esEdicion ? 'Guardar cambios' : 'Crear curso'}
            </button>
            <Link to="/cursos" className="boton boton--secundario">
              Cancelar
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
