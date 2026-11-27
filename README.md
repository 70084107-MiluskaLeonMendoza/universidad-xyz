# Plataforma Académica - Universidad Tecnológica XYZ (PA3)

Solución backend basada en **arquitectura de microservicios** con servicios **RESTful** para la gestión académica de **Estudiantes** y **Cursos**, desarrollada como parte del Producto Académico N° 3 del curso **Desarrollo de Aplicaciones Web**.

## 1. Arquitectura y Tecnologías Utilizadas
* **Entorno de ejecución:** Node.js
* **Framework Web:** Express.js
* **Base de datos:** MySQL
* **Pruebas automatizadas:** Jest y Supertest
* **Control de versiones:** Git y GitHub

## 2. Estructura del Proyecto
```text
universidad-xyz/
├── database/
│   └── schema.sql                       # Script de creación de tablas MySQL
├── microservicio-estudiantes/
│   └── index.js                         # API RESTful CRUD de Estudiantes (Puerto 3001)
├── microservicio-cursos/
│   └── index.js                         # API RESTful CRUD de Cursos (Puerto 3002)
├── tests/
│   └── api.test.js                      # Pruebas automatizadas con Jest y Supertest
├── package.json                         # Dependencias y scripts de ejecución
└── README.md                            # Informe técnico del proyecto
