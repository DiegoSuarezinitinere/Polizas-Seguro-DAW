import { useState, useContext } from 'react';
import { ContextoRegex } from '../ContextoRegex.jsx';

// Estado inicial vacío del formulario
const ESTADO_INICIAL = {
  id_poliza: '',
  vigencia: '',
  matricula: '',
  edad_coche: '',
  edad_tomador: '',
  cilindrada: '',
  cilindros: '',
  transmision: 'Manual',
  comb_electrico: 'Combustión',
  peso: '',
  siniestro: '0'
};

function FormularioAlta({ urlApi, recargar }) {
  // Cogemos las expresiones regulares del Context
  const { regexId, regexMatricula } = useContext(ContextoRegex);

  const [datos, setDatos] = useState(ESTADO_INICIAL);
  const [error, setError] = useState('');

  // Cuando el usuario cambia algún campo
  const cambiar = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  // Validar todos los campos según las reglas del enunciado
  const validar = () => {
    // 2. Todos los campos son obligatorios
    for (const campo in datos) {
      if (datos[campo] === '' || datos[campo] === null) {
        return 'Todos los campos son obligatorios';
      }
    }

    // 1. ID con formato IDXXXXX
    if (!regexId.test(datos.id_poliza)) {
      return 'El ID debe tener el formato IDXXXXX (5 dígitos)';
    }

    // 3. Vigencia entre 1 y 21
    const vig = Number(datos.vigencia);
    if (vig < 1 || vig > 21) {
      return 'La vigencia debe estar entre 1 y 21 meses';
    }

    // 4. Matrícula formato español
    if (!regexMatricula.test(datos.matricula)) {
      return 'Matrícula incorrecta. Formato: 4 números + 3 letras (sin vocales, Ñ ni Q)';
    }

    // 5. Edad coche entre 0 y 10
    const edadC = Number(datos.edad_coche);
    if (edadC < 0 || edadC > 10) {
      return 'La edad del coche debe estar entre 0 y 10';
    }

    // 6. Edad tomador entre 18 y 90
    const edadT = Number(datos.edad_tomador);
    if (edadT < 18 || edadT > 90) {
      return 'La edad del tomador debe estar entre 18 y 90';
    }

    // 7. Transmisión y combustible solo sus valores
    if (datos.transmision !== 'Manual' && datos.transmision !== 'Automática') {
      return 'Transmisión inválida';
    }
    if (datos.comb_electrico !== 'Combustión' && datos.comb_electrico !== 'Eléctrico') {
      return 'Tipo de combustible inválido';
    }

    return '';
  };

  // Cuando se envía el formulario
  const enviar = (e) => {
    e.preventDefault();
    const mensajeError = validar();
    if (mensajeError) {
      setError(mensajeError);
      return;
    }

    // Convertimos los números a number antes de enviar
    const polizaNueva = {
      id_poliza: datos.id_poliza,
      vigencia: Number(datos.vigencia),
      matricula: datos.matricula,
      edad_coche: Number(datos.edad_coche),
      edad_tomador: Number(datos.edad_tomador),
      cilindrada: Number(datos.cilindrada),
      cilindros: Number(datos.cilindros),
      transmision: datos.transmision,
      comb_electrico: datos.comb_electrico,
      peso: Number(datos.peso),
      siniestro: Number(datos.siniestro)
    };

    fetch(`${urlApi}/polizas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(polizaNueva)
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('Error en el alta');
        return respuesta.json();
      })
      .then(() => {
        alert('Póliza creada correctamente');
        setDatos(ESTADO_INICIAL);
        setError('');
        recargar();
      })
      .catch(err => setError('No se pudo crear la póliza (¿id duplicado?)'));
  };

  return (
    <div>
      <h2>Alta de póliza</h2>
      <form onSubmit={enviar} className="formulario">
        <label>ID de póliza:
          <input name="id_poliza" value={datos.id_poliza} onChange={cambiar} />
        </label>
        <label>Vigencia (meses):
          <input type="number" name="vigencia" value={datos.vigencia} onChange={cambiar} />
        </label>
        <label>Matrícula:
          <input name="matricula" value={datos.matricula} onChange={cambiar} />
        </label>
        <label>Edad del coche:
          <input type="number" name="edad_coche" value={datos.edad_coche} onChange={cambiar} />
        </label>
        <label>Edad del tomador:
          <input type="number" name="edad_tomador" value={datos.edad_tomador} onChange={cambiar} />
        </label>
        <label>Cilindrada (cc):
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
        <label>Tipo de combustible:
          <select name="comb_electrico" value={datos.comb_electrico} onChange={cambiar}>
            <option value="Combustión">Combustión</option>
            <option value="Eléctrico">Eléctrico</option>
          </select>
        </label>
        <label>Peso (Kg):
          <input type="number" name="peso" value={datos.peso} onChange={cambiar} />
        </label>
        <label>¿Ha tenido siniestro?
          <select name="siniestro" value={datos.siniestro} onChange={cambiar}>
            <option value="0">No</option>
            <option value="1">Sí</option>
          </select>
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">Crear póliza</button>
      </form>
    </div>
  );
}

export default FormularioAlta;
