import React from 'react'; // Importamos React, necesario para crear componentes.
import Image from 'next/image'; // Importamos el componente Image de Next.js para optimizar imágenes.

// Definimos la ruta al archivo SVG que usaremos como marco para los módulos del Header.
const MODULE_FRAME_PATH = '/svgs/card/card.svg'; 

// --- Componente `ModuleLink` ---
// Este es un componente reutilizable para cada uno de los 5 módulos del Header (Biblioteca, Misiones, etc.).
// Recibe propiedades (props) para personalizar su contenido y color.
const ModuleLink = ({ title, subtitle, color }) => {
  // Creamos una clase de Tailwind para la sombra, usando el color dinámico.
  const shadowColor = `shadow-${color}-600/50`;
  
  return (
    // Contenedor principal de cada módulo.
    // `relative`: Permite posicionar elementos hijos de forma absoluta dentro de él.
    // `h-24 sm:h-28`: Altura responsive (24 unidades en móvil, 28 en pantallas pequeñas y superiores).
    // `transition-all duration-300`: Animación suave para los cambios de estilo.
    // `cursor-pointer`: Indica que es un elemento interactivo.
    // `hover:shadow-lg hover:${shadowColor}`: Efecto de sombra al pasar el ratón.
    // `overflow-hidden`: Asegura que el contenido no se salga del borde.
    <div
      className={`relative h-24 sm:h-28 transition-all duration-300 cursor-pointer 
                  hover:shadow-lg hover:${shadowColor} overflow-hidden`}
    >
      
      {/* 1. Marco SVG (card.svg) - Z-index 0 */}
      {/* Este div contiene el SVG del marco, posicionado en el fondo. */}
      <div className="absolute inset-0 z-0">
          {/* La imagen SVG del marco. */}
          {/* `src`: Ruta al SVG. */}
          {/* `alt`: Texto alternativo. */}
          {/* `className`: `w-full h-full object-fill` para que el SVG ocupe todo el espacio y se estire. */}
          {/* `opacity-100`: Opacidad completa. */}
          {/* `style`: Añade un efecto de brillo (drop-shadow) con el color del módulo. */}
          <img
              src={MODULE_FRAME_PATH} 
              alt={`Marco ${title}`}
              className="w-full h-full object-fill opacity-100" 
              style={{ filter: `drop-shadow(0 0 5px var(--color-${color}-500))` }}
          />
      </div>
      
      {/* 2. Contenido del Módulo - Z-index 10 */}
      {/* Este div contiene el título y subtítulo del módulo, posicionado encima del marco. */}
      {/* `relative z-10`: Lo coloca por encima del marco SVG. */}
      {/* `p-4`: Padding interno. */}
      <div className="relative z-10 p-4">
        {/* Título del módulo. */}
        {/* `text-lg font-bold text-white`: Estilo de texto. */}
        {/* `transition-colors duration-200 hover:text-${color}-400`: Cambio de color al pasar el ratón. */}
        <h3 className={`text-lg font-bold text-white transition-colors duration-200 hover:text-${color}-400`}>{title}</h3>
        {/* Subtítulo del módulo. */}
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
      </div>
    </div>
  );
};


// --- Componente `Header` ---
// Este es el componente principal de la cabecera de la aplicación.
// Contiene la sección del perfil de usuario y el menú de módulos.
const Header = () => {
  // Definimos la lista de módulos que se mostrarán en la sección inferior del Header.
  const modules = [
    { title: 'Biblioteca', subtitle: 'Contenido Orbital', color: 'green' },
    { title: 'Misiones', subtitle: 'Exámenes Académicos', color: 'cyan' },
    { title: 'Simulaciones', subtitle: 'Labs Interactivos', color: 'amber' },
    { title: 'Entretenimiento', subtitle: 'Juegos Educativos', color: 'fuchsia' },
    { title: 'Escuadrón', subtitle: 'Torneos BR', color: 'red' },
  ];

  return (
    // Contenedor principal del Header.
    // `space-y-6`: Añade un espacio vertical de 24px entre los elementos hijos directos.
    <header className="space-y-6">
      
      {/* 1. SECCIÓN SUPERIOR: Perfil del Usuario */}
      {/* Este div contiene toda la información del perfil y su marco. */}
      {/* `relative p-2 bg-transparent rounded-lg`: Posicionamiento relativo, padding, fondo transparente y esquinas redondeadas. */}
      <div className="relative p-2 bg-transparent rounded-lg"> 
        
        {/* Marco SVG de la Cabecera (Perfil) - Z-index 0 */}
        {/* Contenedor para el SVG del marco principal del perfil. */}
        <div className="absolute inset-0 z-0">
          {/* La imagen SVG del marco. */}
          {/* `src`: Ruta al SVG `marco_header_2.svg` (el circular). */}
          {/* `alt`: Texto alternativo. */}
          {/* `className`: `w-full h-full object-fill` para que el SVG ocupe todo el espacio y se estire. */}
          {/* `opacity-100`: Opacidad completa. */}
          <img
            src="/svgs/marco_header/marco_header_2.svg" 
            alt="Marco de perfil futurista"
            className="w-full h-full object-fill opacity-100"
          />
        </div>
        
        {/* Contenido del Perfil - Z-index 10 */}
        {/* Este div contiene el avatar, la información del usuario y los 4 cuadrados de la derecha. */}
        {/* `relative z-10`: Lo coloca por encima del marco SVG. */}
        {/* `flex flex-col md:flex-row`: En móvil, los elementos se apilan verticalmente (`flex-col`).
                                       En pantallas medianas (`md`) y superiores, se colocan en fila (`flex-row`). */}
        {/* `items-center`: Centra los elementos verticalmente en modo fila, o horizontalmente en modo columna. */}
        {/* `space-y-4 md:space-y-0`: Espacio vertical entre elementos en móvil, sin espacio vertical en desktop. */}
        {/* `md:space-x-4`: Espacio horizontal entre elementos en desktop. */}
        {/* `p-4`: Padding interno. */}
        <div className="relative z-10 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 p-4"> 
          
          {/* Avatar del Usuario */}
          {/* `relative w-16 h-16`: Tamaño del avatar. */}
          {/* `rounded-full overflow-hidden`: Hace que la imagen sea circular y recorta lo que se salga. */}
          {/* `border-2 border-cyan-400`: Borde cian alrededor del avatar. */}
          {/* `shrink-0`: Evita que el avatar se encoja en diseños flexibles. */}
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-cyan-400 shrink-0">
            {/* Componente Image de Next.js para optimización. */}
            <Image 
              src="/imagen/imagen_perfil.jpg" 
              alt="Avatar del Usuario" 
              width={64} 
              height={64} 
              className="object-cover" // La imagen cubre el área sin deformarse.
            />
          </div>
          {/* Información del Usuario (Nombre, Nivel, ID, Barra de Progreso) */}
          {/* `w-full md:flex-1`: Ocupa todo el ancho en móvil, y el espacio restante en desktop. */}
          <div className="w-full md:flex-1">
            {/* Nombre y Nivel */}
            <div className="flex items-center space-x-3 mb-1">
              <h2 className="text-xl font-bold text-white">DAVID MOLCHE</h2>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500 text-black">
                Nivel 5
              </span>
            </div>
            {/* Academia e ID */}
            <p className="text-sm text-gray-400">Academia DC-Orbital - ID-0000000</p>
            {/* Barra de Progreso */}
            <div className="w-full h-2 bg-gray-700 mt-2 rounded-full overflow-hidden">
              <div className="h-full w-2/3 bg-blue-500"></div> {/* Progreso actual */}
            </div>
          </div>
          {/* Cuatro Cuadrados de Placeholder (visibles solo en pantallas grandes) */}
          {/* `hidden lg:flex`: Ocultos en móvil, visibles como flexbox en pantallas grandes (`lg`). */}
          {/* `space-x-4`: Espacio horizontal entre los cuadrados. */}
          <div className="hidden lg:flex space-x-4">
            <div className="w-12 h-12 bg-gray-800 border border-gray-700"></div>
            <div className="w-12 h-12 bg-gray-800 border border-gray-700"></div>
            <div className="w-12 h-12 bg-gray-800 border border-gray-700"></div>
            <div className="w-12 h-12 bg-gray-800 border border-gray-700"></div>
          </div>
        </div>
      </div>

      {/* 2. SECCIÓN INFERIOR: Menú de Módulos */}
      {/* Cuadrícula para los enlaces a los módulos. */}
      {/* `grid grid-cols-2 md:grid-cols-5`: 2 columnas en móvil, 5 en pantallas medianas y superiores. */}
      {/* `gap-4 mt-6`: Espacio entre los módulos y margen superior. */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
        {/* Mapeamos la lista de módulos para renderizar un `ModuleLink` por cada uno. */}
        {modules.map((module) => (
          <ModuleLink
            key={module.title} // Clave única para cada elemento de la lista.
            title={module.title} // Título del módulo.
            subtitle={module.subtitle} // Subtítulo del módulo.
            color={module.color} // Color asociado al módulo.
          />
        ))}
      </div>
    </header>
  );
};

// Exportamos el componente `Header` para que pueda ser usado en el layout principal.
export default Header;
