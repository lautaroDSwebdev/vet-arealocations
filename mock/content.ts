/**
 * Centralized content/text for the entire application.
 * Edit this file to change any text displayed on the website.
 */

// ============================================
// BRAND & GENERAL
// ============================================
export const brand = {
  name: 'Veteri',
  tagline: 'Encuentra al veterinario perfecto para tu mascota',
  logoAlt: 'Veteri',
  logoUrl: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cB05jLuQ52SL3mt35efOP0xxZ2LepV.png' || '/vet-logo.svg',
};

// ============================================
// NAVIGATION
// ============================================
export const navigation = {
  links: [
    { label: 'Inicio', href: '/' },
    { label: 'Buscar veterinarias', href: '/search' },
    { label: 'Cómo funciona', href: '#how-it-works' },
    { label: 'Beneficios', href: '#benefits' },
  ],
  cta: 'Buscar ahora',
};

// ============================================
// HERO SECTION
// ============================================
export const hero = {
  badge: 'De confianza para dueños de mascotas en todas partes',
  title: 'Encuentra al',
  titleHighlight: 'Veterinario perfecto',
  titleEnd: 'para tu mascota',
  subtitle: 'Busca entre miles de clínicas veterinarias verificadas cerca de ti. Brinda la mejor atención a tus familiares peludos, con plumas o escamas.',
  stats: [
    { value: '5,000+', label: 'Mascotas felices' },
    { value: '500+', label: 'Clínicas verificadas' },
    { value: '24/7', label: 'Atención de emergencia' },
  ],
};

// ============================================
// SEARCH FORM
// ============================================
export const searchForm = {
  locationLabel: 'Ubicación',
  locationPlaceholder: 'Ingresa ciudad o barrio...',
  locationPlaceholderCompact: 'Ingresa ubicación...',
  animalTypeLabel: 'Tipo de animal',
  animalTypePlaceholder: 'Selecciona tipo de animal',
  servicesLabel: 'Servicios',
  servicesPlaceholder: (count: number) => `${count} servicios seleccionados`,
  submitButton: 'Encontrar veterinarias',
  validationMessages: {
    locationRequired: 'Por favor ingresa una ubicación',
  },
};

// ============================================
// HOW IT WORKS SECTION
// ============================================
export const howItWorks = {
  title: 'Cómo funciona',
  subtitle: 'Encontrar al veterinario adecuado nunca fue tan fácil',
  steps: [
    {
      title: 'Buscar',
      description: 'Ingresa tu ubicación y el tipo de servicio que necesitas para tu mascota.',
    },
    {
      title: 'Explorar',
      description: 'Explora clínicas veterinarias verificadas en nuestro mapa interactivo.',
    },
    {
      title: 'Conectar',
      description: 'Contacta a la clínica por WhatsApp o teléfono para agendar una cita.',
    },
  ],
};

// ============================================
// BENEFITS SECTION
// ============================================
export const benefits = {
  title: '¿Por qué elegir Veteri?',
  subtitle: 'Hacemos fácil encontrar atención veterinaria confiable',
  items: [
    {
      title: 'Clínicas verificadas',
      description: 'Todas las clínicas están verificadas para garantizar atención de calidad.',
    },
    {
      title: 'Atención de emergencia 24/7',
      description: 'Encuentra clínicas con servicios de emergencia las 24 horas.',
    },
    {
      title: 'Reseñas reales',
      description: 'Lee reseñas honestas de otros dueños de mascotas para decidir mejor.',
    },
    {
      title: 'Atención especializada',
      description: 'Encuentra especialistas para perros, gatos, exóticos, aves y más.',
    },
    {
      title: 'Búsqueda por ubicación',
      description: 'Descubre clínicas cercanas con nuestro mapa interactivo.',
    },
    {
      title: 'Contacto directo',
      description: 'Conéctate directamente con las clínicas por WhatsApp o llamada.',
    },
  ],
};

// ============================================
// FOOTER
// ============================================
export const footer = {
  description: 'Ayudando a dueños de mascotas a encontrar atención veterinaria confiable desde 2024. La salud de tu mascota es nuestra prioridad.',
  quickLinks: {
    title: 'Enlaces rápidos',
    links: [
      { label: 'Buscar veterinarias', href: '/search' },
      { label: 'Cómo funciona', href: '#how-it-works' },
      { label: 'Beneficios', href: '#benefits' },
    ],
  },
  contact: {
    title: 'Contacto',
    email: 'support@veteri.com',
    phone: '+1 (555) 123-4567',
    hours: 'Lunes a Viernes, 9am - 6pm',
  },
  copyright: (year: number) => `© ${year} Veteri. Todos los derechos reservados.`,
};

// ============================================
// SEARCH FILTERS
// ============================================
export const searchFilters = {
  locationPlaceholder: 'Ingresa ubicación...',
  sortOptions: {
    rating: 'Mejor valoradas',
    distance: 'Más cercanas',
    name: 'Nombre A-Z',
  },
  filtersButton: 'Filtros',
  filtersTitle: 'Filtros',
  animalTypeTitle: 'Tipo de animal',
  servicesTitle: 'Servicios',
  clearAllFilters: 'Borrar todos los filtros',
};

// ============================================
// SEARCH RESULTS
// ============================================
export const searchResults = {
  startSearch: {
    title: 'Comienza tu búsqueda',
    description: 'Ingresa una ubicación y filtros para encontrar veterinarias cerca de ti.',
  },
  error: {
    title: 'Algo salió mal',
    description: 'No pudimos cargar los resultados. Intenta de nuevo.',
    toast: 'Error al cargar las veterinarias. Intenta de nuevo.',
  },
  noResults: {
    title: 'No se encontraron resultados',
    description: 'Prueba ajustando tus filtros o buscando en otra zona.',
  },
  foundResults: (count: number) => `Se encontraron ${count} veterinarias`,
};

// ============================================
// VET CARD
// ============================================
export const vetCard = {
  openBadge: 'Abierto',
  reviewsLabel: (count: number) => `(${count} reseñas)`,
};

// ============================================
// VET DETAILS PAGE
// ============================================
export const vetDetails = {
  backButton: 'Volver a los resultados de búsqueda',
  openNow: 'Abierto ahora',
  closed: 'Cerrado',
  about: 'Acerca de',
  services: 'Servicios',
  animalsWeTreat: 'Animales que atendemos',
  ourTeam: 'Nuestro equipo',
  recentReviews: 'Reseñas recientes',
  contactInfo: {
    title: 'Información de contacto',
    visitWebsite: 'Visitar sitio web',
    whatsappButton: 'Contactar por WhatsApp',
    whatsappMessage: '¡Hola! Encontré su clínica en Veteri y me gustaría agendar una cita.',
  },
  workingHours: {
    title: 'Horario de atención',
    closed: 'Cerrado',
  },
};

// ============================================
// SERVICE & ANIMAL TYPE OPTIONS
// ============================================
export const serviceOptions = [
  { value: 'consultation', label: 'Consulta' },
  { value: 'vaccination', label: 'Vacunación' },
  { value: 'surgery', label: 'Cirugía' },
  { value: 'dental', label: 'Cuidado dental' },
  { value: 'grooming', label: 'Peluquería' },
  { value: 'emergency', label: 'Atención de emergencia' },
  { value: 'laboratory', label: 'Laboratorio' },
  { value: 'imaging', label: 'Rayos X / Imagenología' },
  { value: 'hospitalization', label: 'Hospitalización' },
  { value: 'pharmacy', label: 'Farmacia' },
];

export const animalTypeOptions = [
  { value: 'dog', label: 'Perros' },
  { value: 'cat', label: 'Gatos' },
  { value: 'bird', label: 'Aves' },
  { value: 'exotic', label: 'Mascotas exóticas' },
  { value: 'farm', label: 'Animales de granja' },
  { value: 'reptile', label: 'Reptiles' },
  { value: 'small-animal', label: 'Pequeños animales' },
];
