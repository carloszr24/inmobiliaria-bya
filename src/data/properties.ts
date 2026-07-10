import type { Property } from '@/types'

const now = new Date('2026-07-10T12:00:00.000Z')

/** Catálogo demo en archivo (sin Supabase). */
export const DEMO_PROPERTIES: Property[] = [
  {
    id: 'casa-torrox-park',
    title: 'Encantadora casa de dos plantas con jardín en Torrox Park',
    price: 290_000,
    location: 'Torrox Park, Torrox',
    province: 'Málaga',
    type: 'casa',
    operation: 'venta',
    status: 'disponible',
    description: `Presentamos esta acogedora vivienda unifamiliar situada en una de las zonas más tranquilas y demandadas de Torrox: Torrox Park. Rodeada de naturaleza y con un entorno residencial cuidado, esta casa es ideal tanto para residencia habitual como para vacaciones o inversión de alquiler.

Distribución de la vivienda

La casa está distribuida en dos plantas, lo que permite una separación cómoda entre la zona de día y la zona de descanso:

Planta superior
• 3 dormitorios luminosos y bien distribuidos
• Uno de los dormitorios cuenta con acceso a un balcón privado
• 2 baños completos, uno de ellos en suite

Planta baja
• Salón-comedor amplio y acogedor, con acceso directo al exterior
• Cocina independiente, totalmente equipada
• Un baño completo
• Jardín privado, ideal para disfrutar del clima mediterráneo, comer al aire libre o crear una zona de relax

Ubicación y entorno

Situada en una urbanización residencial consolidada, la vivienda se encuentra a tan solo unos minutos en coche de las playas de Torrox Costa, supermercados, restaurantes y demás servicios. La zona es conocida por su tranquilidad y excelente clima durante todo el año.

Además, cuenta con fácil acceso por carretera y zonas de aparcamiento cercanas.

Resumen
• Vivienda unifamiliar en Torrox Park
• 3 dormitorios
• 3 baños (2 en planta superior, 1 en planta baja)
• Jardín privado
• Zona de aparcamiento cercana
• Ubicación tranquila y bien comunicada

Una propiedad funcional, acogedora y lista para entrar a vivir.

Precio: 290.000 €
Interesados llamen al 620 25 61 36`,
    images: JSON.stringify([
      '/images/byainmo1.png',
      '/images/byainmo1(1).png',
      '/images/byainmo1(2).png',
      '/images/byainmo1(3).png',
    ]),
    bedrooms: 3,
    bathrooms: 3,
    sqMeters: null,
    availability: 'Disponible',
    condition: 'Buen estado',
    extras: [],
    featured: true,
    archived: false,
    sortOrder: 1,
    createdAt: now,
    updatedAt: now,
  },
]
