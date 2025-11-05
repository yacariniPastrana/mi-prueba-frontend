// app/(main)/page.js
// Este archivo define la página principal de tu aplicación, la "Biblioteca Orbital".
// Aquí es donde se cargan los cursos, se maneja la búsqueda y se muestran los resultados.

'use client'; // Esta directiva es necesaria en Next.js 13+ para usar Hooks de React (como useState, useEffect)
              // en componentes que se renderizan en el cliente (en el navegador del usuario).

// Importamos los Hooks de React que vamos a usar.
import { useState, useEffect, useMemo } from 'react';
// Importamos las funciones para interactuar con nuestra "API" (simulada o real).
// loginUser: para obtener un token de autenticación.
// getCourses: para obtener la lista de cursos usando ese token.
import { loginUser, getCourses } from '@/lib/api'; 
// Importamos el componente ModuleGrid, que se encargará de mostrar los cursos en una cuadrícula.
import ModuleGrid from '@/components/modules/moduleGrid';
// Importamos el componente SearchBar, que es la barra de búsqueda.
import SearchBar from '@/components/ui/searchBar';

// Este es el componente principal de tu página.
export default function BibliotecaOrbital() {
  // --- 1. Estados del Componente ---
  // Los "estados" son variables que React "observa". Cuando cambian, React sabe que debe
  // volver a renderizar (actualizar) la parte de la interfaz que usa esa variable.

  // `courses`: Almacena la lista completa de cursos obtenidos de la API.
  // `setCourses`: Es la función que usaremos para actualizar `courses`.
  const [courses, setCourses] = useState([]);
  
  // `isLoading`: Indica si los datos aún se están cargando de la API.
  // `setIsLoading`: Función para actualizar `isLoading`.
  const [isLoading, setIsLoading] = useState(true);
  
  // `searchTerm`: Almacena el texto que el usuario escribe en la barra de búsqueda.
  // `setSearchTerm`: Función para actualizar `searchTerm`.
  const [searchTerm, setSearchTerm] = useState('');

  // --- 2. Lógica de Carga de Datos (useEffect) ---
  // `useEffect` es un Hook de React que nos permite ejecutar código "con efectos secundarios",
  // como llamadas a APIs, después de que el componente se haya renderizado.
  useEffect(() => {
    // Definimos una función asíncrona para obtener los datos.
    async function fetchData() {
      try {
        // Intentamos iniciar sesión para obtener un token.
        const token = await loginUser(); 
        if (token) {
          // Si tenemos un token, lo usamos para obtener la lista de cursos.
          const fetchedCourses = await getCourses(token); 
          // Actualizamos el estado `courses` con los cursos obtenidos.
          setCourses(fetchedCourses);
        }
      } catch (error) {
        // Si algo sale mal durante la carga, mostramos un error en la consola.
        console.error("Fallo al obtener datos de la API:", error);
        // Aquí podrías, opcionalmente, mostrar un mensaje de error al usuario.
      } finally {
        // Una vez que la carga ha terminado (éxito o error), ponemos `isLoading` a `false`.
        setIsLoading(false);
      }
    }

    // Llamamos a la función `fetchData` para que se ejecute.
    fetchData();
  }, []); // El array vacío `[]` como segundo argumento significa que este `useEffect`
          // solo se ejecutará una vez, después del primer renderizado del componente.
          // Es como el `componentDidMount` en componentes de clase.

  // --- 3. Lógica de Filtrado de Cursos (useMemo) ---
  // `useMemo` es un Hook que "memoriza" el resultado de una función.
  // Solo recalcula el resultado si alguna de sus dependencias (en este caso `courses` o `searchTerm`) cambia.
  // Esto es útil para optimizar el rendimiento, evitando cálculos innecesarios.
  const filteredCourses = useMemo(() => {
    // Si no hay término de búsqueda, mostramos todos los cursos.
    if (!searchTerm) {
      return courses; 
    }
    // Convertimos el término de búsqueda a minúsculas para que la búsqueda no distinga entre mayúsculas y minúsculas.
    const lowerCaseSearch = searchTerm.toLowerCase();

    // Filtramos la lista de cursos.
    return courses.filter(course => {
      // Intentamos obtener el nombre del curso de varias propiedades posibles,
      // o usamos un string vacío si no se encuentra ninguna.
      const courseName = course.nombre_curso_oficial || course.name || course.id || ''; 
      
      // Comprobamos si el nombre del curso (en minúsculas) incluye el término de búsqueda.
      return courseName.toLowerCase().includes(lowerCaseSearch);
    });
  }, [courses, searchTerm]); // Este `useMemo` se recalculará solo cuando `courses` o `searchTerm` cambien.

  // --- 4. Renderizado de la Interfaz ---
  // Aquí definimos qué se va a mostrar en la pantalla.
  return (
    // Contenedor principal de la página, con espacio vertical entre sus elementos.
    <div className="space-y-8">
      {/* Título principal de la página. */}
      <h1 className="text-3xl font-bold text-orange-400">Biblioteca Orbital</h1>
      
      {/* 1. Barra de Búsqueda */}
      {/* Pasamos la función `setSearchTerm` al componente SearchBar.
          Cuando el usuario escriba algo, SearchBar llamará a `setSearchTerm`
          para actualizar el estado `searchTerm` de esta página. */}
      <SearchBar onSearch={setSearchTerm} />

      {/* 2. Renderizado Condicional de los Cursos */}
      {/* Aquí usamos una lógica condicional para mostrar diferentes cosas
          dependiendo del estado de la carga y los resultados de la búsqueda. */}
      {isLoading ? (
        // Si `isLoading` es `true`, mostramos un mensaje de carga.
        <p className="text-cyan-400">Cargando contenido orbital...</p>
      ) : filteredCourses.length === 0 ? (
        // Si `isLoading` es `false` pero no hay cursos filtrados, mostramos un mensaje de "no encontrados".
        <p className="text-red-500">No se encontraron cursos con el término de búsqueda. Intente otra palabra.</p>
      ) : (
        // Si `isLoading` es `false` y hay cursos, mostramos la cuadrícula de cursos.
        // Le pasamos la lista de `filteredCourses` al componente ModuleGrid.
        <ModuleGrid courses={filteredCourses} />
      )}
    </div>
  );
}
