const request = require('supertest');
const appEstudiantes = require('../microservicio-estudiantes/index');
const appCursos = require('../microservicio-cursos/index');

describe('Pruebas Automatizadas - Microservicio de Estudiantes', () => {
  test('GET /api/estudiantes debe listar los estudiantes', async () => {
    const res = await request(appEstudiantes).get('/api/estudiantes');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/estudiantes debe registrar un nuevo estudiante', async () => {
    const res = await request(appEstudiantes)
      .post('/api/estudiantes')
      .send({
        codigo: 'EST002',
        nombres: 'Ana',
        apellidos: 'Gomez',
        correo: 'ana.gomez@continental.edu.pe',
        carrera: 'Ingeniería de Software'
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.codigo).toBe('EST002');
  });
});

describe('Pruebas Automatizadas - Microservicio de Cursos', () => {
  test('GET /api/cursos debe listar los cursos', async () => {
    const res = await request(appCursos).get('/api/cursos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/cursos debe registrar un nuevo curso', async () => {
    const res = await request(appCursos)
      .post('/api/cursos')
      .send({
        codigo: 'CUR002',
        nombre: 'Arquitectura de Software',
        creditos: 2,
        docente: 'Ing. Christian Alonso Vega Cervantes'
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.codigo).toBe('CUR002');
  });
});
