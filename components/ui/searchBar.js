// components/ui/SearchBar.js
// Este componente representa una barra de búsqueda reutilizable.
// Permite al usuario introducir texto para filtrar contenido.

import React from 'react'; // Importamos React, necesario para crear componentes.

// Este es el componente funcional `SearchBar`.
// Recibe una única propiedad (prop):
// - `onSearch`: Una función que se llamará cada vez que el usuario escriba en la barra de búsqueda.
const SearchBar = ({ onSearch }) => {
  return (
    // Contenedor principal de la barra de búsqueda.
    // `relative`: Permite posicionar el icono de lupa de forma absoluta dentro de él.
    // `w-full max-w-lg`: Ocupa todo el ancho disponible, pero con un ancho máximo de 512px (lg).
    // `mb-6`: Margen inferior de 24px.
    <div className="relative w-full max-w-lg mb-6">
      {/* Campo de entrada de texto (input). */}
      <input
        type="text" // Tipo de input: texto.
        placeholder="Buscar curso por nombre..." // Texto que se muestra cuando el campo está vacío.
        // `onChange`: Evento que se dispara cada vez que el valor del input cambia.
        // Llama a la función `onSearch` (pasada como prop) con el valor actual del input.
        onChange={(e) => onSearch(e.target.value)}
        // Clases de Tailwind para estilizar el input.
        // `w-full`: Ocupa todo el ancho de su contenedor.
        // `py-2 pl-12 pr-4`: Padding vertical, padding izquierdo (para el icono) y padding derecho.
        // `bg-gray-900`: Fondo gris oscuro.
        // `border border-orange-700`: Borde de 1px de color naranja oscuro.
        // `text-white`: Color del texto blanco.
        // `rounded-lg`: Esquinas redondeadas.
        // `focus:outline-none focus:ring-2 focus:ring-cyan-500`: Elimina el contorno por defecto al enfocar
        //                                                      y añade un anillo de color cian.
        // `transition-shadow duration-200`: Transición suave para el efecto de enfoque.
        className="w-full py-2 pl-12 pr-4 bg-gray-900 border border-orange-700 text-white rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow duration-200"
      />
      {/* Icono de Lupa */}
      {/* `absolute left-4 top-1/2`: Posiciona el icono de forma absoluta a 16px de la izquierda y a la mitad de la altura. */}
      {/* `transform -translate-y-1/2`: Centra verticalmente el icono. */}
      {/* `text-orange-400`: Color del icono. */}
      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-orange-400">🔍</span>
    </div>
  );
};

// Exportamos el componente para que pueda ser usado en otras partes de la aplicación (como en `page.js`).
export default SearchBar;
