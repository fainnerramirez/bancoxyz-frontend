# BancoXYZ

Aplicación web de banca desarrollada con React y TypeScript como prueba técnica.

## Funcionalidades

- Inicio y cierre de sesión con rutas protegidas
- Consulta de saldo
- Transferencias inmediatas y programadas
- Historial con filtros por destinatario, valor y fecha
- Tema claro y oscuro

## Tecnologías

React, TypeScript, Create React App, Chakra UI v2, React Router v6,
Zustand, React Hook Form, Axios, Sonner, Jest y React Testing Library.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación y ejecución

```bash
git clone URL_DEL_REPOSITORIO
cd NOMBRE_DEL_PROYECTO
npm install
npm start
```

La aplicación se abre en http://localhost:3000.

## Usuarios de prueba

| Correo | Contraseña |
|---|---|
| gabriel@topaz.com | 1111 |
| alejo@topaz.com | 2222 |
| wilson@topaz.com | 3333 |

## Pruebas

```bash
npm test
```

## Compilación

```bash
npm run build
```

## Estructura

```
src/
├── api/          # cliente HTTP y endpoints
├── components/   # componentes compartidos
├── features/     # autenticación, saldo y transferencias
└── pages/        # una carpeta por pantalla
```

## Decisiones técnicas

- Organización por funcionalidades.
- La sesión se guarda en `sessionStorage` mediante Zustand.
- El límite por saldo se valida solo en transferencias para hoy.

## Limitaciones de la API

- No permite peticiones CORS desde el navegador. En desarrollo se usa
  `src/setupProxy.js` y en Vercel las reglas de `vercel.json`.
- `POST /transfer` responde con éxito, pero el saldo y el listado no cambian.
- La ejecución de transferencias programadas depende del servidor y no se
  puede verificar con la API de prueba.

## Demo

[Ver la aplicación](https://bancoxyz-tau.vercel.app)