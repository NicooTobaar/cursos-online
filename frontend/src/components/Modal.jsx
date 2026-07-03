import './Modal.css';

export function ModalConfirmacion({ titulo, mensaje, onConfirmar, onCancelar, confirmando }) {
  return (
    <div className="modal-fondo" role="dialog" aria-modal="true">
      <div className="modal-caja">
        <h3>{titulo}</h3>
        <p>{mensaje}</p>
        <div className="modal-caja__acciones">
          <button className="boton boton--sm boton--secundario" onClick={onCancelar}>
            Cancelar
          </button>
          <button className="boton boton--sm boton--peligro" onClick={onConfirmar} disabled={confirmando}>
            {confirmando ? 'Eliminando…' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}
