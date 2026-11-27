const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let estudiantes = [
  {
    id: 1,
    codigo: 'EST001',
    nombres: 'Pamela Miluska',
    apellidos: 'Leon Mendoza',
    correo: '70084107@continental.edu.pe',
    carrera: 'Ingeniería de Sistemas e Informática'
  }
];
let nextId = 2;

// Listar todos los estudiantes
app.get('/api/estudiantes', (req, res) => {
  res.status(200).json(estudiantes);
});

// Consultar estudiante por ID
app.get('/api/estudiantes/:id', (req, res) => {
  const estudiante = estudiantes.find(e => e.id === parseInt(req.params.id));
  if (!estudiante) return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
  res.status(200).json(estudiante);
});

// Registrar estudiante
app.post('/api/estudiantes', (req, res) => {
  const { codigo, nombres, apellidos, correo, carrera } = req.body;
  if (!codigo || !nombres || !apellidos || !correo || !carrera) {
    return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
  }
  const nuevoEstudiante = { id: nextId++, codigo, nombres, apellidos, correo, carrera };
  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
});

// Actualizar estudiante
app.put('/api/estudiantes/:id', (req, res) => {
  const index = estudiantes.findIndex(e => e.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ mensaje: 'Estudiante no encontrado' });

  estudiantes[index] = { ...estudiantes[index], ...req.body };
  res.status(200).json(estudiantes[index]);
});

// Eliminar estudiante
app.delete('/api/estudiantes/:id', (req, res) => {
  const index = estudiantes.findIndex(e => e.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ mensaje: 'Estudiante no encontrado' });

  const eliminado = estudiantes.splice(index, 1);
  res.status(200).json({ mensaje: 'Estudiante eliminado', estudiante: eliminado[0] });
});

const PORT = 3001;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Microservicio Estudiantes activo en puerto ${PORT}`));
}

module.exports = app;
