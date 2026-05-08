import { useState, useContext } from 'react';
import { ContextoRegex } from '../ContextoRegex.jsx';

function FormularioEdicion({ urlApi, recargar }) {
  const { regexId } = useContext(ContextoRegex);

  const [idBuscar, setIdBuscar] = useState('');
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');

  // Buscar la póliza por id
  const buscar = () => {
    if (!regexId.test(idBuscar)) {
      setError('El ID debe tener el formato IDXXXXX');
      setDatos(null);
      return;
    }

    fetch(`${urlApi}/polizas/${idBuscar}`)
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No encontrada');
        return respuesta.json();
      })
      .then(poliza => {
        setDatos(poliza);
        setError('');
      })
      .catch(() => {
        setError('Póliza no encontrada');
        setDatos(null);
      });
  };

  // Modificar campos (excepto id y matricula que son de solo lectura)
  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  // Validaciones para el guardado
  const validar = () => {
    const vig = Number(datos.vigencia);
    if (vig < 1 || vig > 21) return 'La vigencia debe estar entre 1 y 21';

    const edadC = Number(datos.edad_coche);
    if (edadC < 0 || edadC > 10) return 'Edad del coche entre 0 y 10';

    const edadT = Number(datos.edad_tomador);
    if (edadT < 18 || edadT > 90) return 'Edad del tomador entre 18 y 90';

    if (datos.transmision !== 'Manual' && datos.transmision !== 'Automática')
      return 'Transmisión inválida';
    if (datos.comb_electrico !== 'Combustión' && datos.comb_electrico !== 'Eléctrico')
      return 'Combustible inválido';

    return '';
  };

  // Guardar cambios
  const guardar = (e) => {
    e.preventDefault();
    const msg = validar();
    if (msg) {
      setError(msg);
      return;
    }

    const polizaActualizada = {
      ...datos,
      vigencia: Number(datos.vigencia),
      edad_coche: Number(datos.edad_coche),
      edad_tomador: Number(datos.edad_tomador),
      cilindrada: Number(datos.cilindrada),
      cilindros: Number(datos.cilindros),
      peso: Number(datos.peso),
      siniestro: Number(datos.siniestro)
    };

    fetch(`${urlApi}/polizas/`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(polizaActualizada)
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('Error');
        return respuesta.json();
      })
      .then(() => {
        alert('Póliza actualizada');
        setError('');
        recargar();
      })
      .catch(() => setError('No se pudo actualizar'));
  };

  return (
    <div>
      <h2>Editar póliza</h2>

      <div className="formulario">
        <label>Buscar por ID:
          <input value={idBuscar} onChange={e => setIdBuscar(e.target.value)} />
        </label>
        <button onClick={buscar}>Buscar</button>
      </div>

      {error && <p className="error">{error}</p>}

      {datos && (
        <form onSubmit={guardar} className="formulario">
          <label>ID (no editable):
            <input value={datos.id_poliza} readOnly />
          </label>
          <label>Matrícula (no editable):
            <input value={datos.matricula} readOnly />
          </label>
          <label>Vigencia:
            <input type="number" name="vigencia" value={datos.vigencia} onChange={cambiar} />
          </label>
          <label>Edad del coche:
            <input type="number" name="edad_coche" value={datos.edad_coche} onChange={cambiar} />
          </label>
          <label>Edad del tomador:
            <input type="number" name="edad_tomador" value={datos.edad_tomador} onChange={cambiar} />
          </label>
          <label>Cilindrada:
            <input type="number" name="cilindrada" value={datos.cilindrada} onChange={cambiar} />
          </label>
          <label>Cilindros:
            <input type="number" name="cilindros" value={datos.cilindros} onChange={cambiar} />
          </label>
          <label>Transmisión:
            <select name="transmision" value={datos.transmision} onChange={cambiar}>
              <option value="Manual">Manual</option>
              <option value="Automática">Automática</option>
            </select>
          </label>
          <label>Combustible:
            <select name="comb_electrico" value={datos.comb_electrico} onChange={cambiar}>
              <option value="Combustión">Combustión</option>
              <option value="Eléctrico">Eléctrico</option>
            </select>
          </label>
          <label>Peso:
            <input type="number" name="peso" value={datos.peso} onChange={cambiar} />
          </label>
          <label>Siniestro:
            <select name="siniestro" value={datos.siniestro} onChange={cambiar}>
              <option value="0">No</option>
              <option value="1">Sí</option>
            </select>
          </label>

          <button type="submit">Guardar cambios</button>
        </form>
      )}
    </div>
  );
}

export default FormularioEdicion;
