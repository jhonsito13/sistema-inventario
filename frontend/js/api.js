// la direccion del backend
const BASE_URL = 'http://127.0.0.1:8000/api';

// FUNCIÓN DE LOGIN
// Cuando se le envia al backend el usUario y la contraseña el bakend responde con JWT
async function login(username, password) {
    const respuesta = await fetch(`${BASE_URL}/token/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })

    });

    const datos = await respuesta.json();
  
    if (datos.access) {
        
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
    

    const opciones = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
    
        }
    };

    if (body) {
        opciones.body = JSON.stringify(body);
    }

    const respuesta = await fetch(`${BASE_URL}${endpoint}`, opciones);
    return respuesta.json();
}