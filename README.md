# PedidosApp - Documentación del Proyecto

## Descripción
PedidosApp es una aplicación web desarrollada con Ionic React para la gestión de pedidos, productos y usuarios, con un backend Node.js/Express y base de datos MongoDB. Incluye roles de usuario y administrador, autenticación JWT y funcionalidades de carrito de compras, pedidos y administración.

---

## Estructura del Proyecto

```
pedidos-backend/
  package.json
  server.js
  models/
    Pedido.js
    Pedido.ts
    Usuario.js
  routes/
    pedidos.js
    pedidos.ts
    usuarios.js

pedidosApp/
  capacitor.config.ts
  cypress.config.ts
  index.html
  ionic.config.json
  package.json
  tsconfig.json
  vite.config.ts
  src/
    App.tsx
    pages/
      Login.tsx
      Register.tsx
      Tab1.tsx (Productos)
      Tab2.tsx (Carrito)
      Tab3.tsx (Pedidos)
    services/
      api.ts
    ...
```

---


## Requisitos Previos

- Node.js >= 16.x
- npm >= 8.x
- Git
- MongoDB Atlas (o instancia MongoDB remota)
- Navegador moderno (Chrome, Edge, Firefox, etc)

---

## Clonado del Proyecto

Clona el repositorio y entra a la carpeta principal:

```bash
git clone <URL_DEL_REPO>
cd appPedidos
```

---

---


## Configuración del Backend (pedidos-backend)

1. **Instalar dependencias:**
   ```bash
   cd pedidos-backend
   npm install
   ```

2. **Variables de entorno:**
   Crea un archivo `.env` en la raíz de `pedidos-backend`:
   ```env
   MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
   JWT_SECRET=tu_clave_secreta
   PORT=4000
   ```
   - Cambia los valores según tu base de datos y seguridad.

3. **Comandos útiles:**
   - Iniciar en modo producción:
     ```bash
     npm start
     ```
   - Iniciar en modo desarrollo (con recarga automática):
     ```bash
     npm run dev
     ```
   - Ejecutar pruebas (si existen):
     ```bash
     npm test
     ```

4. **Estructura de carpetas relevante:**
   - `models/`: Modelos de Mongoose (Pedido, Usuario)
   - `routes/`: Rutas de la API (pedidos, usuarios)
   - `server.js`: Punto de entrada del backend

5. **Acceso a la API:**
   - Por defecto: `http://localhost:4000`
   - Ejemplo de endpoint: `POST /usuarios/login`, `GET /productos`, `POST /pedidos`

---

---


## Configuración del Frontend (pedidosApp)

1. **Instalar dependencias:**
   ```bash
   cd pedidosApp
   npm install
   ```

2. **Configurar la URL del backend:**
   Edita `src/services/api.ts`:
   ```ts
   export const api = axios.create({
     baseURL: 'http://localhost:4000', // Cambia por la URL de tu backend
   });
   ```

3. **Comandos útiles:**
   - Iniciar la app:
     ```bash
     npm start
     ```
   - Compilar para producción:
     ```bash
     npm run build
     ```
   - Ejecutar pruebas end-to-end:
     ```bash
     npx cypress open
     ```

4. **Estructura de carpetas relevante:**
   - `src/pages/`: Vistas principales (Login, Register, Productos, Carrito, Pedidos)
   - `src/services/api.ts`: Configuración de Axios para llamadas al backend
   - `cypress/`: Pruebas automáticas

5. **Acceso a la app:**
   - Por defecto: `http://localhost:5173`

---

---


## Configuración de la Base de Datos Remota (MongoDB Atlas)

1. **Crear cuenta en MongoDB Atlas:**
   - Ve a https://www.mongodb.com/cloud/atlas y crea una cuenta gratuita.

2. **Crear un Cluster:**
   - Sigue el asistente para crear un cluster gratuito.

3. **Crear un usuario de base de datos:**
   - Ve a "Database Access" y crea un usuario con contraseña.

4. **Permitir acceso desde tu IP:**
   - Ve a "Network Access" y añade tu IP pública o `0.0.0.0/0` para acceso global (no recomendado en producción).

5. **Obtener la cadena de conexión:**
   - Ve a "Clusters" > "Connect" > "Connect your application" y copia la URI.
   - Ejemplo:
     ```
     mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
     ```

6. **Coloca la URI en el archivo `.env` del backend.**

---

## Variables de entorno de ejemplo

**Backend (`pedidos-backend/.env`):**
```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/miapp?retryWrites=true&w=majority
JWT_SECRET=miclaveultrasecreta
PORT=4000
```

**Frontend:**
No requiere variables de entorno por defecto, solo asegúrate de que la URL del backend esté bien configurada en `api.ts`.

---

## Ejemplo de flujo de uso

1. Registrar usuario desde la app (pestaña de registro)
2. Iniciar sesión
3. Navegar a "Productos" y agregar productos al carrito
4. Ir a "Carrito" y finalizar compra
5. Ver pedidos en la pestaña "Pedidos"
6. Si eres admin, puedes cambiar el estado de los pedidos

---

## Tips de desarrollo

- Si cambias el backend, reinicia el servidor para aplicar cambios.
- Si usas MongoDB Atlas, revisa los logs en la consola web de Atlas para depurar conexiones.
- Puedes usar herramientas como Postman para probar la API directamente.
- Si tienes problemas de CORS, revisa la configuración del backend (usa el paquete `cors`).
- Para desarrollo móvil, puedes usar `ionic capacitor run android` (requiere configuración extra).

---

## Despliegue en producción

1. Sube el backend a un servidor (Heroku, Render, Railway, etc) y configura las variables de entorno.
2. Sube el frontend a Vercel, Netlify o similar, configurando la URL del backend en producción.
3. Asegúrate de que la base de datos esté protegida y no uses usuarios admin globales.

---

## Recursos útiles

- [Documentación de Ionic React](https://ionicframework.com/docs/react)
- [Documentación de Express](https://expressjs.com/)
- [Documentación de MongoDB Atlas](https://www.mongodb.com/docs/atlas/)
- [Axios](https://axios-http.com/)

---

---

## Pruebas End-to-End (opcional)

- Cypress está configurado en `pedidosApp/cypress/`.
- Para ejecutar pruebas:
  ```bash
  cd pedidosApp
  npx cypress open
  ```

---

## Notas Adicionales

- El login y registro están en la pestaña correspondiente.
- El usuario admin puede cambiar el estado de los pedidos.
- Los usuarios pueden ver sus pedidos y repetirlos.
- El botón "Finalizar compra" está en el carrito y muestra un modal de confirmación.

---
