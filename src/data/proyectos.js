/**
 * Proyectos del portafolio. Todos pesan lo mismo: no hay destacado.
 *
 * Campos:
 *   id          identificador único (kebab-case)
 *   nombre      título visible
 *   categoria   etiqueta corta sobre el título
 *   resumen     qué es y para quién
 *   aportacion  qué puso Angel de su parte
 *   stack       claves de tecnologias.js
 *   web         URL en producción (opcional)
 *   video       grabación en bucle que sustituye al iframe en la vista previa
 *               (opcional; para webs cuya gracia es la animación de scroll)
 *   poster      primer fotograma del vídeo, en webp
 *   codigo      URL del repositorio (opcional)
 *   anio        año o rango
 *
 * El orden del array es el orden en pantalla.
 */
export const PROYECTOS = [
  {
    id: 'sixth-street-burgers',
    nombre: 'Sixth Street Burgers',
    categoria: { es: 'Web premium', en: 'Premium website' },
    resumen: {
      es: 'Web para una hamburguesería de smash burgers en Puerto del Carmen, Lanzarote, con alma de diner americano de noche. Al hacer scroll, la hamburguesa se abre capa a capa y cada sección entra con su propio ritmo, su tipografía y su gráfica.',
      en: 'Website for a smash burger joint in Puerto del Carmen, Lanzarote, with the soul of a late-night American diner. As you scroll, the burger opens up layer by layer and every section arrives with its own rhythm, type and graphics.',
    },
    aportacion: {
      es: 'Diseño y desarrollo íntegro. La animación de scroll es código propio, fotograma a fotograma y sin librerías, igual de fluida en móvil que en escritorio. Cinco idiomas, carta completa, mapa interactivo y edición de la carta sin tocar código.',
      en: 'End-to-end design and development. The scroll animation is hand-built, frame by frame and with no libraries, just as smooth on mobile as on desktop. Five languages, the full menu, an interactive map and menu editing with no code.',
    },
    stack: ['nextjs', 'typescript', 'tailwind', 'supabase'],
    web: 'https://www.sixth-street-burgers.com',
    // La hamburguesa se abre al hacer scroll y un iframe no se puede
    // desplazar desde fuera: va grabada de la web real (1280×800, 5,7 s).
    video: `${import.meta.env.BASE_URL}previews/sixth-street.mp4`,
    poster: `${import.meta.env.BASE_URL}previews/sixth-street.webp`,
    anio: '2026',
  },
  {
    id: 'el-bocadito',
    nombre: 'El Bocadito',
    categoria: { es: 'Producto en producción', en: 'Live product' },
    resumen: {
      es: 'Web completa para una taberna de tapas en Lanzarote: carta, reservas e identidad digital, con dominio propio y gestión autónoma por parte del restaurante.',
      en: 'Complete website for a tapas tavern in Lanzarote: menu, bookings and digital identity, on its own domain and fully managed by the restaurant.',
    },
    aportacion: {
      es: 'Diseño y desarrollo íntegro, desde la identidad visual hasta el despliegue y la puesta en marcha del dominio.',
      en: 'End-to-end design and development, from visual identity to deployment and domain setup.',
    },
    stack: ['react', 'tailwind', 'vite', 'supabase'],
    web: 'https://elbocadito.net',
    anio: '2026',
  },
  {
    id: 'casa-tere',
    nombre: 'Casa Tere',
    categoria: { es: 'Web y carta digital', en: 'Website & digital menu' },
    resumen: {
      es: 'Web y carta digital por QR para Casa Tere, restaurante de pescado fresco y brasa a pie de playa en Playa Honda, Lanzarote. Indica en directo si está abierto, y el restaurante la edita entera desde el móvil.',
      en: 'Website and QR digital menu for Casa Tere, a beachfront restaurant serving fresh fish and grilled dishes in Playa Honda, Lanzarote. It shows live whether it’s open, and the restaurant edits all of it from a phone.',
    },
    aportacion: {
      es: 'Diseño propio a partir del logo: carta editorial por capítulos con alérgenos y bodega, cinco idiomas con traducción automática, exportación a PDF y QR para las mesas.',
      en: 'An original design built from the logo: an editorial menu in chapters with allergens and a wine list, five languages with automatic translation, PDF export and table QR codes.',
    },
    stack: ['react', 'vite', 'supabase'],
    web: 'https://www.casatere.net',
    anio: '2026',
  },
  {
    id: 'joyeria-mapy',
    nombre: 'Joyería Mapy',
    categoria: { es: 'Automatización', en: 'Automation' },
    resumen: {
      es: 'Automatización de la tienda online de Joyería Mapy, joyería desde 1970: los relojes de cada proveedor entran solos en el catálogo, con fotos, ficha técnica, precio y SEO, en lugar de subirse a mano uno a uno.',
      en: 'Automation for the online shop of Joyería Mapy, a jeweller since 1970: watches from each supplier land in the catalogue on their own, with photos, specs, price and SEO, instead of being uploaded by hand one by one.',
    },
    aportacion: {
      es: 'Una tubería que cada noche revisa ocho marcas (Citizen, Seiko, Oris, Bulova…), unifica sus datos y los publica en la tienda con controles de calidad. Sumar un proveedor nuevo cuesta un adaptador pequeño, no un proyecto.',
      en: 'A pipeline that checks eight brands every night (Citizen, Seiko, Oris, Bulova…), unifies their data and publishes it to the shop with quality checks. Adding a new supplier takes a small adapter, not a whole project.',
    },
    stack: ['python', 'githubactions'],
    web: 'https://joyeriamapy.com/es/',
    anio: '2026',
  },
  {
    id: 'pinchos-cana',
    nombre: 'Pinchos Caña',
    categoria: { es: 'Carta digital', en: 'Digital menu' },
    resumen: {
      es: 'Carta digital con QR autogenerado, disponible en español, inglés y portugués, editable desde el móvil por el propio personal.',
      en: 'Digital menu with a self-generated QR code, available in Spanish, English and Portuguese, editable from a phone by the staff themselves.',
    },
    aportacion: {
      es: 'Sistema de edición pensado para el personal de sala: cambiar un precio cuesta lo mismo que mandar un mensaje.',
      en: 'An editing flow built for waitstaff: changing a price takes no more effort than sending a text.',
    },
    stack: ['react', 'vite', 'tailwind', 'supabase'],
    web: 'https://pinchos-cana.vercel.app',
    codigo: 'https://github.com/glitterboy16/pinchos-cana',
    anio: '2026',
  },
  {
    id: 'como-en-casa',
    nombre: 'Como en Casa',
    categoria: { es: 'Carta digital', en: 'Digital menu' },
    resumen: {
      es: 'Carta digital de comida tradicional para el restaurante Como en Casa, pensada para consultarse desde el móvil en la propia mesa.',
      en: 'Digital menu of traditional food for the Como en Casa restaurant, made to be browsed from a phone right at the table.',
    },
    aportacion: {
      es: 'Interfaz de lectura rápida: la carta entera cabe en un pulgar, sin PDF ni descargas.',
      en: 'A fast-reading interface: the whole menu fits under one thumb, with no PDFs or downloads.',
    },
    stack: ['react', 'tailwind', 'supabase'],
    web: 'https://como-en-casa-carta.vercel.app',
    anio: '2026',
  },
];
