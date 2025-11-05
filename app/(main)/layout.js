import Header from '@/components/layout/header'; // Importamos el componente Header para usarlo en este layout.

// Este es el componente de layout principal para las rutas dentro de `app/(main)`.
// Actúa como un envoltorio para todas las páginas que se encuentren en esta sección.
// Recibe `children` como prop, que es el contenido de la página actual (por ejemplo, `page.js`).
export default function MainLayout({ children }) {
  return (
    // Contenedor principal de todo el layout.
    // `min-h-screen`: Asegura que el div ocupe al menos el 100% de la altura de la ventana (viewport).
    // `dark`: Aplica el tema oscuro (si está configurado en Tailwind).
    // `text-white`: Establece el color del texto a blanco por defecto para este contenedor.
    // NOTA: El color de fondo se define en `globals.css` para el `body` o en una capa de fondo animada.
    <div className="min-h-screen dark text-white"> 
      
      {/* Contenedor interno para aplicar padding y centrar el contenido. */}
      {/* `p-6 md:p-8`: Añade padding (espaciado interno) de 24px en móvil y 32px en pantallas medianas y superiores. */}
      <div className="p-6 md:p-8">
        
        {/* Aquí renderizamos el componente Header. */}
        {/* Contiene la sección del perfil de usuario y el menú de módulos. */}
        <Header /> 

        {/* Separador visual con efecto de gradiente. */}
        {/* `my-8`: Margen vertical de 32px. */}
        {/* `h-px`: Altura de 1px (una línea muy fina). */}
        {/* `bg-gradient-to-r from-transparent via-orange-400 to-transparent`:
            Crea un gradiente horizontal que va de transparente a naranja (en el centro) y de nuevo a transparente.
            Esto da un efecto de línea luminosa que se desvanece en los extremos. */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
        
        {/* El contenido de la página actual (por ejemplo, `app/(main)/page.js`) se renderiza aquí. */}
        <main>
          {children}
        </main>
      </div>
    </div>
  );
}
