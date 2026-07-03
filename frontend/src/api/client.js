const BASE_URL = 'http://localhost:8080';

// Evento personalizado para notificar que la sesión expiró (401)
// El AuthContext escucha este evento para limpiar el estado y redirigir.
function notifyUnauthorized() {
  window.dispatchEvent(new CustomEvent('auth:unauthorized'));
}

function getToken() {
  return localStorage.getItem('token');
}

/**
 * Wrapper sobre fetch que:
 * - Agrega el header Authorization: Bearer <token> si existe token
 * - Lanza un error legible si la respuesta no es OK
 * - Si la respuesta es 401, limpia el token y notifica para redirigir al login
 */
async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (networkError) {
    throw new Error('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
  }

  if (response.status === 401) {
    localStorage.removeItem('token');
    notifyUnauthorized();
    throw new Error('Tu sesión expiró. Inicia sesión nuevamente.');
  }

  if (response.status === 204) {
    return null;
  }

  let data = null;
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const mensaje = data?.mensaje || `Error en la solicitud (${response.status})`;
    throw new Error(mensaje);
  }

  return data;
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
};
