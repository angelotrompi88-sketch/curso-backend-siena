const express = require('express');
const app = express();

app.use(express.json());

// Arreglo global en memoria para guardar los reportes
let reportes = [];

// Ruta GET para listar todos los reportes comunitarios acumulados
app.get('/reportes', (req, res) => {
  res.json(reportes);
});

// Ruta POST para registrar un nuevo reporte
app.post('/reportes', (req, res) => {
  const reporte = {
    id: reportes.length + 1,
    tipo: req.body.tipo,
    descripcion: req.body.descripcion
  };

  reportes.push(reporte);

  res.json({
    mensaje: "Reporte registrado",
    reporte: reporte
  });
});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});