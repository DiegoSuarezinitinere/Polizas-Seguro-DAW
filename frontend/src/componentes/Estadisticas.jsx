import { useState } from 'react';

function Estadisticas({ urlApi }) {
  // Filtros que selecciona el usuario
  const [transmision, setTransmision] = useState('');
  const [combustible, setCombustible] = useState('');
  const [siniestro, setSiniestro] = useState('');

  // Resultado que devuelve el backend
  const [datos, setDatos] = useState(null);

  const calcular = () => {
    // Construimos los parámetros de la URL solo con los filtros activos
    const parametros = new URLSearchParams();
    if (transmision) parametros.append('transmision', transmision);
    if (combustible) parametros.append('comb_electrico', combustible);
    if (siniestro !== '') parametros.append('siniestro', siniestro);

    fetch(`${urlApi}/estadisticas?${parametros.toString()}`)
      .then(respuesta => respuesta.json())
      .then(resultado => setDatos(resultado))
      .catch(error => console.error('Error en estadísticas:', error));
  };

  return (
    <div>
      <h2>Estadísticas</h2>

      <div className="formulario">
        <label>Transmisión:
          <select value={transmision} onChange={e => setTransmision(e.target.value)}>
            <option value="">Todas</option>
            <option value="Manual">Manual</option>
            <option value="Automática">Automática</option>
          </select>
        </label>

        <label>Combustible:
          <select value={combustible} onChange={e => setCombustible(e.target.value)}>
            <option value="">Todos</option>
            <option value="Combustión">Combustión</option>
            <option value="Eléctrico">Eléctrico</option>
          </select>
        </label>

        <label>Siniestro:
          <select value={siniestro} onChange={e => setSiniestro(e.target.value)}>
            <option value="">Todos</option>
            <option value="1">Sí</option>
            <option value="0">No</option>
          </select>
        </label>

        <button onClick={calcular}>Calcular estadísticas</button>
      </div>

      {datos && (
        <div className="resultado">
          <h3>Resultados</h3>
          <p>Total de pólizas: <strong>{datos.total}</strong></p>
          <p>Porcentaje con siniestro: <strong>{datos.porcentaje_siniestro}%</strong></p>
          <p>Porcentaje sin siniestro: <strong>{datos.porcentaje_sin_siniestro}%</strong></p>
          <p>Edad media del coche: <strong>{datos.media_edad_coche}</strong></p>
          <p>Edad media del tomador: <strong>{datos.media_edad_tomador}</strong></p>
        </div>
      )}
    </div>
  );
}

export default Estadisticas;
