# Plataforma de Cursos Online

Proyecto full stack para la evaluación de **Programación de Aplicaciones Web** (UCM).
Backend en **Spring Boot 3 + JWT + MySQL**, Frontend en **React 19 + React Router**.

## Estructura del proyecto

```
cursos-online/
├── backend/     → API REST (Spring Boot)
└── frontend/    → SPA (React + Vite)
```

---

## 1. Requisitos previos

Antes de empezar, instala en tu computador:

- **Java 17** o superior → verifica con `java -version`
- **Maven** → verifica con `mvn -version` (o usa el wrapper si lo agregas)
- **MySQL 8** corriendo localmente → verifica con `mysql --version`
- **Node.js 18+** y **npm** → verifica con `node -v` y `npm -v`

---

## 2. Configurar la base de datos

No necesitas crear la base de datos a mano: el backend está configurado con
`createDatabaseIfNotExist=true`, así que la crea automáticamente al arrancar.

Solo asegúrate de que MySQL esté corriendo y que el usuario `root` con
contraseña `root` pueda conectarse (es la configuración por defecto en
`backend/src/main/resources/application.properties`).

Si tu MySQL usa otro usuario/contraseña, edita estas líneas en
`backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

---

## 3. Levantar el backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

El backend debería quedar corriendo en **http://localhost:8080**.

Al arrancar por primera vez:
- Se crea automáticamente la base de datos `cursos_online`.
- Se crean automáticamente las tablas (gracias a `ddl-auto=update`).
- Se insertan automáticamente los roles `ROLE_USER` y `ROLE_ADMIN`.

### Verificar que el backend funciona

Puedes probar el registro de un usuario administrador con `curl`:

```bash
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123","email":"admin@ucm.cl","rol":"ROLE_ADMIN"}'
```

Y luego el login:

```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

Si recibes un token JWT en la respuesta, el backend está funcionando correctamente.

---

## 4. Levantar el frontend

En **otra terminal** (deja el backend corriendo):

```bash
cd frontend
npm install
npm run dev
```

El frontend quedará disponible en **http://localhost:5173** (o el puerto que indique Vite).

---

## 5. Probar la plataforma completa

1. Abre `http://localhost:5173` en el navegador.
2. Como no hay usuarios todavía, ve a **"Regístrate aquí"**.
3. Crea primero una cuenta de tipo **Instructor / Administrador** (rol ADMIN).
   - Con esta cuenta podrás crear instructores, cursos y módulos.
4. Inicia sesión con esa cuenta y ve a **Instructores → + Nuevo instructor** y crea al menos uno.
5. Ve a **Cursos → + Nuevo curso** y crea uno o más cursos (necesitas el instructor creado en el paso anterior).
6. Dentro del curso, agrega módulos con **+ Nuevo módulo**.
7. Cierra sesión y **regístrate de nuevo**, esta vez como **Estudiante** (rol USER).
8. Inicia sesión como estudiante: podrás ver el catálogo de cursos, inscribirte, y revisar tu progreso en **"Mi progreso"**.
9. Vuelve a iniciar sesión como ADMIN para ver y actualizar el estado/progreso de las inscripciones de los estudiantes en **"Inscripciones"**.

---

## 6. Resumen de roles y accesos

| Acción | ROLE_USER (Estudiante) | ROLE_ADMIN (Instructor/Admin) |
|---|---|---|
| Ver catálogo de cursos y módulos | ✅ | ✅ |
| Inscribirse a un curso | ✅ | ✅ |
| Ver su propio progreso | ✅ | — |
| Crear/editar/eliminar cursos | ❌ | ✅ |
| Crear/editar/eliminar módulos | ❌ | ✅ |
| Crear/editar/eliminar instructores | ❌ | ✅ |
| Ver y gestionar todas las inscripciones | ❌ | ✅ |

---

## 7. Notas técnicas

- El backend usa **JWT firmado con HMAC-SHA256**, con claims `sub`, `roles`, `iat`, `exp`.
- El token se guarda en `localStorage` en el frontend y se envía en cada request protegido
  como `Authorization: Bearer <token>`.
- Si el backend responde `401`, el frontend limpia el token y redirige automáticamente al login.
- Arquitectura del backend en capas: `entity → repository → service (interfaz + impl) → controller`,
  con DTOs separados en `dto/in` y `dto/out`, y manejo uniforme de errores con `ErrorInfo`.
- El secreto JWT (`jwt.secret`) está en `application.properties` solo para fines académicos;
  en un entorno real debería ir en una variable de entorno.

---

## 8. Solución de problemas comunes

**Error `Access denied for user 'root'@'localhost'`**
→ Cambia `spring.datasource.username` y `spring.datasource.password` en `application.properties`
con tus credenciales reales de MySQL.

**El frontend no puede conectarse al backend / error de CORS**
→ Verifica que el backend esté corriendo en el puerto `8080` y que no hayas cambiado
`server.port`. La configuración de CORS en `SecurityConfig.java` permite cualquier
origen `http://localhost:*`.

**`401 Unauthorized` en todas las rutas después de un tiempo**
→ El token JWT expira a las 24 horas (`jwt.expiration=86400000`). Vuelve a iniciar sesión.

**Puerto 8080 o 5173 ocupado**
→ Cambia `server.port` en `application.properties` (backend) o usa
`npm run dev -- --port 5174` (frontend), y ajusta `BASE_URL` en
`frontend/src/api/client.js` si cambias el puerto del backend.
