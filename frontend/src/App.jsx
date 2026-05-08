import { useState, useEffect } from 'react';
import { ContextoRegex } from './ContextoRegex.jsx';
import TablaPolizas from './componentes/TablaPolizas.jsx';
import FormularioAlta from './componentes/FormularioAlta.jsx';
import FormularioEdicion from './componentes/FormularioEdicion.jsx';
import EliminarPoliza from './componentes/EliminarPoliza.jsx';
import Estadisticas from './componentes/Estadisticas.jsx';

const URL_API = 'http://localhost:3001';

function App() {
  // Vista actual seleccionada en el menú
  const [vista, setVista] = useState('tabla');
  // Lista de pólizas (estado global de la aplicación)
  const [polizas, setPolizas] = useState([]);

  // Valor del contexto (expresiones regulares)
  const valorContexto = {
    regexId: /^ID\d{5}$/,
    regexMatricula: /^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/
  };

  // Función para recargar las pólizas desde el backend
  const cargarPolizas = () => {
    fetch(`${URL_API}/polizas`)
      .then(respuesta => respuesta.json())
      .then(datos => setPolizas(datos))
      .catch(error => console.error('Error al cargar pólizas:', error));
  };

  // Cargar las pólizas al iniciar la aplicación
  useEffect(() => {
    cargarPolizas();
  }, []);

  return (
    <ContextoRegex.Provider value={valorContexto}>
      <div className="contenedor">
        <h1>Gestión de Pólizas de Seguro</h1>

        <nav className="menu">
          <button onClick={() => setVista('tabla')}>Ver pólizas</button>
          <button onClick={() => setVista('alta')}>Alta</button>
          <button onClick={() => setVista('editar')}>Editar</button>
          <button onClick={() => setVista('eliminar')}>Eliminar</button>
          <button onClick={() => setVista('estadisticas')}>Estadísticas</button>
        </nav>

        <main>
          {vista === 'tabla' && (
            <TablaPolizas
              polizas={polizas}
              urlApi={URL_API}
              recargar={cargarPolizas}
            />
          )}
          {vista === 'alta' && (
            <FormularioAlta urlApi={URL_API} recargar={cargarPolizas} />
          )}
          {vista === 'editar' && (
            <FormularioEdicion urlApi={URL_API} recargar={cargarPolizas} />
          )}
          {vista === 'eliminar' && (
            <EliminarPoliza urlApi={URL_API} recargar={cargarPolizas} />
          )}
          {vista === 'estadisticas' && <Estadisticas urlApi={URL_API} />}
        </main>
      </div>
    </ContextoRegex.Provider>
  );
}

export default App;
