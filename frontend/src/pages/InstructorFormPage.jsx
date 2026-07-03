import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { instructoresApi } from '../api/instructores';
import { Alerta, Cargando } from '../components/Estado';
import '../styles/forms.css';

const FORM_VACIO = { nombreCompleto: '', bio: '', email: '' };

export function InstructorFormPage() {
  const { id } = useParams();
  const esEdicion = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState(FORM_VACIO);
  const [cargando, setCargando] = useState(esEdicion);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!esEdicion) return;
    let activo = true;
    async function cargar() {
      try {
        const instructor = await instructoresApi.buscarPorId(id);
        if (!activo) return;
        setForm({
          nombreCompleto: instructor.nombreCompleto,
          bio: instructor.bio || '',
          email: instructor.email,
        });
      } catch (err) {
        if (activo) setError(err.message || 'No se pudo cargar el instructor.');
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
    if (!form.nombreCompleto.trim()) return 'El nombre completo es obligatorio.';
    if (!form.email.trim()) return 'El email es obligatorio.';
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailValido) return 'Ingresa un email válido.';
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
      nombreCompleto: form.nombreCompleto.trim(),
      bio: form.bio.trim(),
      email: form.email.trim(),
    };

    try {
      if (esEdicion) {
        await instructoresApi.editar(id, payload);
      } else {
        await instructoresApi.crear(payload);
      }
      navigate('/instructores');
    } catch (err) {
      setError(err.message || 'No se pudo guardar el instructor.');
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
          <h1 className="encabezado-pagina__titulo">{esEdicion ? 'Editar instructor' : 'Crear instructor'}</h1>
        </div>
      </div>

      <Alerta tipo="error">{error}</Alerta>

      <form className="form-tarjeta" onSubmit={handleSubmit} noValidate>
        <div className="campo">
          <label htmlFor="nombreCompleto">Nombre completo *</label>
          <input
            id="nombreCompleto"
            type="text"
            value={form.nombreCompleto}
            onChange={(e) => actualizar('nombreCompleto', e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => actualizar('email', e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="bio">Biografía</label>
          <textarea
            id="bio"
            rows={3}
            value={form.bio}
            onChange={(e) => actualizar('bio', e.target.value)}
          />
        </div>

        <div className="form-acciones">
          <button type="submit" className="boton boton--primario" disabled={guardando}>
            {guardando ? 'Guardando…' : esEdicion ? 'Guardar cambios' : 'Crear instructor'}
          </button>
          <Link to="/instructores" className="boton boton--secundario">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
