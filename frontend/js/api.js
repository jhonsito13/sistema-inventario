// La dirección base de tu backend
const BASE_URL = 'http://127.0.0.1:8000/api';

// FUNCIÓN DE LOGIN
// Cuando el usuario pone usuario y contraseña, esta función
// se los manda al backend y recibe el token JWT a cambio
async function login(username, password) {
    const respuesta = await fetch(`${BASE_URL}/token/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
        // JSON.stringify convierte el objeto JS a texto JSON
        // Ej: { username: "admin" } → '{"username":"admin"}'
    });

    const datos = await respuesta.json();
    // respuesta.json() convierte el texto JSON que llegó
    // de vuelta a un objeto JavaScript

    if (datos.access) {
        // Si el backend nos mandó un token, lo guardamos
        // localStorage es como una memoria del navegador
        localStorage.setItem('token', datos.access);
        return true; // login exitoso
    }
    return false; // login fallido
}

// FUNCIÓN PARA LLAMAR LA API
// Cualquier llamada al backend pasa por aquí
// Automáticamente agrega el token en cada petición
async function apiCall(endpoint, method = 'GET', body = null) {
    const token = localStorage.getItem('token');
    // Recuperamos el token que guardamos al hacer login

    const opciones = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
            // Bearer es el tipo de autenticación con JWT
            // El backend lee este header y verifica el token
        }
    };

    if (body) {
        opciones.body = JSON.stringify(body);
    }

    const respuesta = await fetch(`${BASE_URL}${endpoint}`, opciones);
    return respuesta.json();
}