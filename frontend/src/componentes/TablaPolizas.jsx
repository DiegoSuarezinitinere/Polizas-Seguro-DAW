// Componente que muestra todas las pólizas en una tabla
function TablaPolizas({ polizas, urlApi, recargar }) {

  // Eliminar póliza desde el botón de la tabla
  const eliminar = (id) => {
    if (!confirm(`¿Seguro que quieres eliminar la póliza ${id}?`)) return;

    fetch(`${urlApi}/polizas/${id}`, { method: 'DELETE' })
      .then(respuesta => respuesta.json())
      .then(() => {
        alert('Póliza eliminada');
        recargar();
      })
      .catch(error => console.error('Error al eliminar:', error));
  };

  return (
    <div>
      <h2>Listado de pólizas ({polizas.length})</h2>
      <table className="tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Vigencia (meses)</th>
            <th>Matrícula</th>
            <th>Edad coche</th>
            <th>Edad tomador</th>
            <th>Cilindrada</th>
            <th>Cilindros</th>
            <th>Transmisión</th>
            <th>Combustible</th>
            <th>Peso</th>
            <th>Siniestro</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {polizas.map(p => (
            <tr key={p.id_poliza}>
              <td>{p.id_poliza}</td>
              <td>{p.vigencia}</td>
              <td>{p.matricula}</td>
              <td>{p.edad_coche}</td>
              <td>{p.edad_tomador}</td>
              <td>{p.cilindrada}</td>
              <td>{p.cilindros}</td>
              <td>{p.transmision}</td>
              <td>{p.comb_electrico}</td>
              <td>{p.peso}</td>
              <td>{p.siniestro === 1 ? 'Sí' : 'No'}</td>
              <td>
                <button onClick={() => eliminar(p.id_poliza)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaPolizas;
