import React from 'react'; // Importamos React, necesario para crear componentes.

// Definimos la ruta al archivo SVG que usaremos como marco para las tarjetas de curso.
// Esta ruta es relativa a la carpeta `public`.
const COURSE_FRAME_PATH = '/svgs/card/card_curso.svg'; 

// Un mapa de colores que usaremos para dar un estilo diferente a cada tarjeta.
// Esto permite que las tarjetas tengan bordes y sombras de colores variados.
const CARD_COLOR_MAP = [
  'cyan', 'orange', 'pink', 'green', 
];

// Este es el componente `Card` (Tarjeta).
// Recibe dos propiedades (props):
// - `course`: Un objeto que contiene la información de un curso específico.
// - `index`: El índice del curso en la lista, útil para asignar colores cíclicamente.
const Card = ({ course, index }) => {
  
  // Asignamos un color a la tarjeta usando el `index` para rotar entre los colores definidos.
  const color = CARD_COLOR_MAP[index % CARD_COLOR_MAP.length];
  // Creamos una clase de Tailwind para el color del borde superior del botón.
  const borderColor = `border-${color}-500`;
  // Creamos una clase de Tailwind para el color de la sombra al pasar el ratón por encima.
  const shadowColor = `shadow-${color}-600/30`;

  // Determinamos el nombre del curso. Intentamos obtenerlo de `nombre_curso_oficial`,
  // luego de `name`, y si no existe ninguno, usamos un nombre genérico "Curso #X".
  const courseName = course.nombre_curso_oficial || course.name || `Curso ${index + 1}`;
  
  // --- Renderizado de la Tarjeta ---
  return (
    // Contenedor principal de la tarjeta.
    // `relative`: Permite posicionar elementos hijos de forma absoluta dentro de él.
    // `h-full`: Ocupa toda la altura disponible de su padre.
    // `transition-all duration-300`: Añade una transición suave a los cambios de estilo.
    // `hover:shadow-lg hover:${shadowColor}`: Efecto de sombra al pasar el ratón.
    // `overflow-hidden`: Asegura que nada se salga de los bordes de la tarjeta.
    // `bg-black/20`: Un fondo negro semi-transparente para la tarjeta.
    <div 
      className={`relative h-full transition-all duration-300 
                  hover:shadow-lg hover:${shadowColor} overflow-hidden bg-black/20`}
    >
      
      {/* 1. Marco SVG del Curso (card_curso.svg) - Z-index 0 */}
      {/* Este div actúa como contenedor para el SVG del marco. */}
      <div className="absolute inset-0 z-0">
          {/* La imagen SVG del marco. */}
          {/* `src`: La ruta al archivo SVG. */}
          {/* `alt`: Texto alternativo para accesibilidad. */}
          {/* `className`: Clases de Tailwind para posicionamiento y tamaño. */}
          {/*   `w-full h-full`: El SVG ocupa todo el ancho y alto de su contenedor. */}
          {/*   `object-fill`: El SVG se estira para llenar el contenedor (importante para marcos). */}
          {/*   `opacity-50`: Reduce la opacidad del marco para que se integre mejor. */}
          {/* `style`: Añade un efecto de "drop-shadow" (sombra proyectada) con el color asignado,
                       dando un efecto de brillo de neón al marco. */}
          <img 
              src={COURSE_FRAME_PATH}
              alt="Marco Decorativo del Curso"
              className="w-full h-full object-fill opacity-50" 
              style={{ filter: `drop-shadow(0 0 8px var(--color-${color}-500))` }}
          />
      </div>

      {/* 2. Contenido Principal del Curso - Z-index 10 */}
      {/* Este div contiene el placeholder de la imagen y el título del curso. */}
      {/* `relative z-10`: Lo coloca por encima del marco SVG. */}
      {/* `flex-1 flex flex-col items-center justify-center`: Usa Flexbox para centrar
          vertical y horizontalmente el contenido, y lo organiza en columna. */}
      {/* `text-center`: Centra el texto. */}
      {/* `p-8 pt-10 pb-20`: Añade padding (espaciado interno) para separar el contenido de los bordes. */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center p-8 pt-10 pb-20">
        
        {/* Placeholder para una imagen o icono del curso. */}
        {/* `w-24 h-24`: Define un tamaño fijo. */}
        {/* `mb-4`: Margen inferior. */}
        {/* `bg-gray-700/50 rounded-lg border border-gray-600`: Estilo de fondo, bordes y esquinas redondeadas. */}
        <div className="w-24 h-24 mb-4 bg-gray-700/50 rounded-lg border border-gray-600"></div>

        {/* Título del curso. */}
        {/* `text-2xl sm:text-3xl lg:text-4xl`: Tamaño de fuente responsive (más pequeño en móvil, más grande en desktop). */}
        {/* `font-extrabold text-white`: Fuente extra negrita y color blanco. */}
        {/* `mt-4 mb-8`: Márgenes superior e inferior. */}
        {/* `uppercase`: Convierte el texto a mayúsculas. */}
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-4 mb-8 uppercase">
          {courseName}
        </h3>
      </div>
      
      {/* 3. Botón de acción - Z-index 10 */}
      {/* Contenedor para el botón, también por encima del marco SVG. */}
      {/* `text-center`: Centra el botón. */}
      {/* `p-6 pt-0 mt-auto`: Padding y margen superior automático para empujar el botón hacia abajo. */}
      <div className="relative z-10 text-center p-6 pt-0 mt-auto">
        {/* Botón "Adquirir Libro". */}
        {/* `w-full`: Ocupa todo el ancho disponible. */}
        {/* `py-3 px-6`: Padding vertical y horizontal. */}
        {/* `font-bold rounded-md text-xs uppercase`: Estilo de fuente, esquinas redondeadas y texto en mayúsculas. */}
        {/* `transition-all duration-300`: Transición suave para efectos hover. */}
        {/* `border-t-2 ${borderColor}`: Borde superior de 2px con el color dinámico de la tarjeta. */}
        {/* `bg-gray-900/70 hover:bg-gray-800/90`: Fondo oscuro semi-transparente con efecto hover. */}
        {/* `text-white shadow-lg`: Texto blanco y una sombra sutil. */}
        <button 
          className={`w-full py-3 px-6 font-bold rounded-md text-xs uppercase transition-all duration-300 
                      border-t-2 ${borderColor} bg-gray-900/70 hover:bg-gray-800/90 text-white shadow-lg`}
        >
          Adquirir Libro
        </button>
      </div>
    </div>
  );
};

export default Card; // Exportamos el componente para poder usarlo en otras partes de la aplicación.
