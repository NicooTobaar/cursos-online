import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { modulosApi } from '../api/modulos';
import { Alerta, Cargando } from '../components/Estado';
import '../styles/forms.css';

const FORM_VACIO = { titulo: '', orden: '', urlVideo: '' };

export function ModuloFormPage() {
  const { id: cursoId, moduloId } = useParams();
  const esEdicion = !!moduloId;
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
        const modulo = await modulosApi.buscarPorId(moduloId);
        if (!activo) return;
        setForm({
          titulo: modulo.titulo,
          orden: modulo.orden,
          urlVideo: modulo.urlVideo || '',
        });
      } catch (err) {
        if (activo) setError(err.message || 'No se pudo cargar el módulo.');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, [moduloId, esEdicion]);

  function actualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function validar() {
    if (!form.titulo.trim()) return 'El título es obligatorio.';
    if (!form.orden || Number(form.orden) <= 0) return 'Ingresa un orden válido (mayor a 0).';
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
      orden: Number(form.orden),
      urlVideo: form.urlVideo.trim(),
      cursoId: Number(cursoId),
    };

    try {
      if (esEdicion) {
        await modulosApi.editar(moduloId, payload);
      } else {
        await modulosApi.crear(payload);
      }
      navigate(`/cursos/${cursoId}`);
    } catch (err) {
      setError(err.message || 'No se pudo guardar el módulo.');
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
          <h1 className="encabezado-pagina__titulo">{esEdicion ? 'Editar módulo' : 'Crear módulo'}</h1>
        </div>
      </div>

      <Alerta tipo="error">{error}</Alerta>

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
          <label htmlFor="orden">Orden *</label>
          <input
            id="orden"
            type="number"
            min="1"
            step="1"
            value={form.orden}
            onChange={(e) => actualizar('orden', e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="urlVideo">URL del video</label>
          <input
            id="urlVideo"
            type="text"
            placeholder="https://..."
            value={form.urlVideo}
            onChange={(e) => actualizar('urlVideo', e.target.value)}
          />
        </div>

        <div className="form-acciones">
          <button type="submit" className="boton boton--primario" disabled={guardando}>
            {guardando ? 'Guardando…' : esEdicion ? 'Guardar cambios' : 'Crear módulo'}
          </button>
          <Link to={`/cursos/${cursoId}`} className="boton boton--secundario">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
