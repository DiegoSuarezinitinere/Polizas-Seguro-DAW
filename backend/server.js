// Servidor Express para gestión de pólizas de seguro
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3001;
const FICHERO = './seguros.json';

// Middlewares
app.use(cors());
app.use(express.json());

// Función auxiliar: leer pólizas del fichero
function leerPolizas() {
  const datos = fs.readFileSync(FICHERO, 'utf-8');
  return JSON.parse(datos);
}

// Función auxiliar: guardar pólizas en el fichero
function guardarPolizas(polizas) {
  fs.writeFileSync(FICHERO, JSON.stringify(polizas, null, 2), 'utf-8');
}

// GET /polizas -> Devuelve todas las pólizas
app.get('/polizas', (req, res) => {
  const polizas = leerPolizas();
  res.json(polizas);
});

// GET /polizas/:id_poliza -> Devuelve una póliza concreta
app.get('/polizas/:id_poliza', (req, res) => {
  const polizas = leerPolizas();
  const poliza = polizas.find(p => p.id_poliza === req.params.id_poliza);
  if (poliza) {
    res.json(poliza);
  } else {
    res.status(404).json({ error: 'Póliza no encontrada' });
  }
});

// POST /polizas -> Da de alta una nueva póliza
app.post('/polizas', (req, res) => {
  const polizas = leerPolizas();
  const nueva = req.body;

  // Comprobar que no existe ya esa id
  if (polizas.find(p => p.id_poliza === nueva.id_poliza)) {
    return res.status(400).json({ error: 'Ya existe una póliza con ese id' });
  }

  polizas.push(nueva);
  guardarPolizas(polizas);
  res.status(201).json(nueva);
});

// PUT /polizas/ -> Modifica una póliza existente
app.put('/polizas/', (req, res) => {
  const polizas = leerPolizas();
  const datos = req.body;
  const indice = polizas.findIndex(p => p.id_poliza === datos.id_poliza);

  if (indice === -1) {
    return res.status(404).json({ error: 'Póliza no encontrada' });
  }

  // No se permite cambiar id_poliza ni matrícula (mantenemos los originales)
  datos.id_poliza = polizas[indice].id_poliza;
  datos.matricula = polizas[indice].matricula;

  polizas[indice] = datos;
  guardarPolizas(polizas);
  res.json(datos);
});

// DELETE /polizas/:id_poliza -> Elimina una póliza
app.delete('/polizas/:id_poliza', (req, res) => {
  let polizas = leerPolizas();
  const indice = polizas.findIndex(p => p.id_poliza === req.params.id_poliza);

  if (indice === -1) {
    return res.status(404).json({ error: 'Póliza no encontrada' });
  }

  polizas.splice(indice, 1);
  guardarPolizas(polizas);
  res.json({ mensaje: 'Póliza eliminada' });
});

// GET /estadisticas -> Devuelve estadísticas filtradas
// Parámetros opcionales por query: transmision, comb_electrico, siniestro
app.get('/estadisticas', (req, res) => {
  let polizas = leerPolizas();
  const { transmision, comb_electrico, siniestro } = req.query;

  // Aplicar filtros si vienen
  if (transmision) {
    polizas = polizas.filter(p => p.transmision === transmision);
  }
  if (comb_electrico) {
    polizas = polizas.filter(p => p.comb_electrico === comb_electrico);
  }
  if (siniestro !== undefined && siniestro !== '') {
    polizas = polizas.filter(p => p.siniestro === Number(siniestro));
  }

  const total = polizas.length;

  if (total === 0) {
    return res.json({
      total: 0,
      porcentaje_siniestro: 0,
      porcentaje_sin_siniestro: 0,
      media_edad_coche: 0,
      media_edad_tomador: 0
    });
  }

  const conSiniestro = polizas.filter(p => p.siniestro === 1).length;
  const sinSiniestro = total - conSiniestro;

  const sumaEdadCoche = polizas.reduce((suma, p) => suma + p.edad_coche, 0);
  const sumaEdadTomador = polizas.reduce((suma, p) => suma + p.edad_tomador, 0);

  res.json({
    total: total,
    porcentaje_siniestro: ((conSiniestro / total) * 100).toFixed(2),
    porcentaje_sin_siniestro: ((sinSiniestro / total) * 100).toFixed(2),
    media_edad_coche: (sumaEdadCoche / total).toFixed(2),
    media_edad_tomador: (sumaEdadTomador / total).toFixed(2)
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
