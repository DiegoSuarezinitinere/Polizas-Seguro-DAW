import { useState, useContext } from 'react';
import { ContextoRegex } from '../ContextoRegex.jsx';

function EliminarPoliza({ urlApi, recargar }) {
  const { regexId } = useContext(ContextoRegex);

  const [id, setId] = useState('');
  const [mensaje, setMensaje] = useState('');

  const eliminar = (e) => {
    e.preventDefault();

    if (!regexId.test(id)) {
      setMensaje('El ID debe tener formato IDXXXXX');
      return;
    }

    fetch(`${urlApi}/polizas/${id}`, { method: 'DELETE' })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No encontrada');
        return respuesta.json();
      })
      .then(() => {
        setMensaje(`Póliza ${id} eliminada correctamente`);
        setId('');
        recargar();
      })
      .catch(() => setMensaje('No se pudo eliminar la póliza (¿existe el ID?)'));
  };

  return (
    <div>
      <h2>Eliminar póliza</h2>
      <form onSubmit={eliminar} className="formulario">
        <label>ID a eliminar:
          <input value={id} onChange={e => setId(e.target.value)} />
        </label>
        <button type="submit">Eliminar</button>
      </form>
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default EliminarPoliza;
