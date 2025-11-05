const BASE_URL = 'https://api.digitalcollege.edu.pe/api';

/**
 * @function loginUser
 * @description Intenta iniciar sesión en la API para obtener un Bearer Token.
 *              Este token es necesario para autenticar futuras peticiones a la API.
 * @returns {string | null} El token de autenticación si la operación es exitosa, o `null` si falla.
 */
export async function loginUser() {
  // Construimos la URL completa para el endpoint de login.
  const loginUrl = `${BASE_URL}/auth/login-app`;
  // Definimos el "payload" (los datos) que enviaremos en la petición POST.
  // Aquí se incluyen las credenciales de usuario.
  const loginPayload = {
    "email": "miguel@gmail.com",
    "password": "71755767",
    "rememberMe": false
  };

  try {
    // Realizamos la petición POST al endpoint de login.
    // `fetch`: Es una API web para hacer peticiones de red.
    // `method: 'POST'`: Indica que estamos enviando datos.
    // `headers`: Define el tipo de contenido que estamos enviando (JSON).
    // `body`: Los datos del payload convertidos a una cadena JSON.
    // `cache: 'no-store'`: Le dice a Next.js que no guarde en caché esta petición,
    //                      asegurando que siempre se haga una nueva llamada al servidor.
    const response = await fetch(loginUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginPayload),
      cache: 'no-store', 
    });

    // Verificamos si la respuesta de la API fue exitosa (código de estado 2xx).
    if (!response.ok) {
      // Si no fue exitosa, mostramos un error en la consola.
      console.error('Login fallido:', response.status, response.statusText);
      return null; // Devolvemos null indicando que el login falló.
    }

    // Si la respuesta fue exitosa, parseamos el cuerpo de la respuesta como JSON.
    const data = await response.json();
    // Intentamos obtener el token de diferentes posibles ubicaciones en la respuesta JSON.
    // ¡Es importante verificar la estructura real de la API para esto!
    return data.token || data.accessToken || data.data.accessToken; 
    
  } catch (error) {
    // Capturamos cualquier error que ocurra durante la petición (por ejemplo, problemas de red).
    console.error('Error durante la llamada de login:', error);
    return null; // Devolvemos null en caso de error.
  }
}

/**
 * @function getCourses
 * @description Obtiene la lista de cursos. Actualmente, devuelve datos simulados.
 *              Para usar la API real, se debe descomentar el código original.
 * @param {string} token - El Bearer Token necesario para la autorización (si se usa la API real).
 * @returns {Array} La lista de cursos (simulados) o un array vacío si falla la API real.
 */
export async function getCourses(token) {
  // --- INICIO: DATOS SIMULADOS (TEMPORAL) ---
  // Esta sección está activa para propósitos de desarrollo y visualización.
  // Muestra datos de cursos predefinidos para que la interfaz funcione sin depender de la API real.
  console.warn("Usando datos simulados para los cursos. Descomenta la llamada a la API para usar datos reales.");
  const mockCourses = [
    { id: '1', nombre_curso_oficial: 'ÁLGEBRA' },
    { id: '2', nombre_curso_oficial: 'ARITMÉTICA' },
    { id: '3', nombre_curso_oficial: 'GEOMETRÍA' },
    { id: '4', nombre_curso_oficial: 'QUÍMICA' },
    { id: '5', nombre_curso_oficial: 'FÍSICA' },
    { id: '6', nombre_curso_oficial: 'BIOLOGÍA' },
    { id: '7', nombre_curso_oficial: 'HISTORIA' },
  ];
  return mockCourses;
}
