// components/modules/moduleGrid.js
// Este componente se encarga de mostrar una lista de cursos en un formato de cuadrícula (grid).
// Utiliza el componente `Card` para renderizar cada curso individualmente.

// Importamos el componente `Card` que hemos creado.
// `@/components/ui/card` es una ruta alias configurada en `jsconfig.json` para facilitar las importaciones.
import Card from '@/components/ui/card'; 

// Este es el componente funcional `ModuleGrid`.
// Recibe una única propiedad (prop):
// - `courses`: Un array de objetos, donde cada objeto representa un curso.
const ModuleGrid = ({ courses }) => {
  return (
    // Contenedor principal de la cuadrícula.
    // `grid`: Activa el sistema de cuadrícula de CSS Grid.
    // `grid-cols-1`: En pantallas muy pequeñas (móviles), muestra 1 columna.
    // `sm:grid-cols-2`: En pantallas pequeñas (sm - small, tablets), muestra 2 columnas.
    // `lg:grid-cols-3`: En pantallas grandes (lg - large, desktops), muestra 3 columnas.
    //                   (Lo cambiamos de 4 a 3 para que las tarjetas fueran un poco más grandes).
    // `gap-6`: Añade un espacio de 24px (6 * 4px) entre los elementos de la cuadrícula.
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Usamos el método `map` para iterar sobre cada `course` en el array `courses`.
          Por cada curso, renderizamos un componente `Card`. */}
      {courses.map((course, index) => (
        // El componente `Card` recibe:
        // - `key`: Es crucial en React para ayudarle a identificar cada elemento de la lista de forma única.
        //          Usamos `course.id` si existe, o `index` como fallback.
        // - `course`: El objeto completo del curso para que `Card` pueda mostrar su información.
        // - `index`: El índice, que se usa en `Card` para asignar colores cíclicamente.
        <Card key={course.id || index} course={course} index={index} />
      ))}
    </div>
  );
};

// Exportamos el componente para que pueda ser importado y usado en otras partes de la aplicación (como en `page.js`).
export default ModuleGrid;
