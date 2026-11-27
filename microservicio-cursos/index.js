const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let cursos = [
  {
    id: 1,
    codigo: 'CUR001',
    nombre: 'Desarrollo de Aplicaciones Web',
    creditos: 2,
    docente: 'Ing. Christian Alonso Vega Cervantes'
  }
];
let nextId = 2;

// Listar todos los cursos
app.get('/api/cursos', (req, res) => {
  res.status(200).json(cursos);
});

// Consultar curso por ID
app.get('/api/cursos/:id', (req, res) => {
  const curso = cursos.find(c => c.id === parseInt(req.params.id));
  if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado' });
  res.status(200).json(curso);
});

// Registrar curso
app.post('/api/cursos', (req, res) => {
  const { codigo, nombre, creditos, docente } = req.body;
  if (!codigo || !nombre || !creditos || !docente) {
    return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
  }
  const nuevoCurso = { id: nextId++, codigo, nombre, creditos: parseInt(creditos), docente };
  cursos.push(nuevoCurso);
  res.status(201).json(nuevoCurso);
});

// Actualizar curso
app.put('/api/cursos/:id', (req, res) => {
  const index = cursos.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ mensaje: 'Curso no encontrado' });

  cursos[index] = { ...cursos[index], ...req.body };
  res.status(200).json(cursos[index]);
});

// Eliminar curso
app.delete('/api/cursos/:id', (req, res) => {
  const index = cursos.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ mensaje: 'Curso no encontrado' });

  const eliminado = cursos.splice(index, 1);
  res.status(200).json({ mensaje: 'Curso eliminado', curso: eliminado[0] });
});

const PORT = 3002;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Microservicio Cursos activo en puerto ${PORT}`));
}

module.exports = app;
