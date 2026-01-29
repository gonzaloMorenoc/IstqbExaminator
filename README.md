# IstqbExaminator

Simulador interactivo de examenes para la certificacion ISTQB y ASTQB GenAI.

## Caracteristicas principales

- Simulacion de examen con tiempo limite configurado.
- Soporte para multiples idiomas (Español e Ingles).
- Sistema de correccion automatica con visualizacion de respuestas correctas.
- Panel de estadisticas integrado con graficas de evolucion.
- Historial de intentos guardado de forma local.
- Funcionamiento fuera de linea mediante capacidad PWA (Progressive Web App).
- Sistema de busqueda inteligente en preguntas y opciones.
- Modo noche y modo claro persistente.

## Requisitos previos

Es necesario tener instalado Node.js en el sistema para ejecutar el entorno de desarrollo y las pruebas unitarias.

## Instalacion

Para instalar las dependencias necesarias, ejecute el siguiente comando:

```bash
npm install
```

## Desarrollo y ejecucion

Para iniciar el servidor de desarrollo local:

```bash
npm run dev
```

Este comando iniciara un servidor local (usualmente en http://localhost:5173) y abrira la aplicacion en el navegador.

## Pruebas unitarias

El proyecto utiliza Vitest para garantizar la integridad del codigo.

- Ejecutar las pruebas una vez:
  ```bash
  npm test
  ```

- Ejecutar las pruebas en modo observacion (watch mode):
  ```bash
  npm run test:watch
  ```

- Generar informe de cobertura de codigo:
  ```bash
  npm run test:coverage
  ```

## Estructura del proyecto

- /js: Logica principal, utilidades e internacionalizacion.
- /css: Estilos generales del simulador.
- /tests: Suite de pruebas unitarias y configuracion de entorno.
- /public: Recursos estaticos e iconos de la aplicacion.
- index.html: Punto de entrada principal de la aplicacion.
- service-worker.js: Configuracion para el soporte offline.

## Tecnologias utilizadas

- JavaScript Vanilla y Modulos ESM.
- HTML5 y CSS3.
- Chart.js para la visualizacion de datos.
- Vite como servidor de desarrollo y empaquetador.
- Vitest y jsdom para el entorno de pruebas.
