// Todos los datos del evento en un solo lugar.
export const EVENTO = {
  institucion: 'Institución Educativa Emblemática Nacional "Santa Isabel" – Huancayo',
  institucionCorta: 'I.E.E. Nacional "Santa Isabel" · Huancayo',
  promocion: '2026',
  siglas: 'S.H.A.N.H.E.T.',
  lema: 'Siempre hermanos, aunque nuestra historia esté terminando',
  nombreEvento: 'Ceremonia y Fiesta de Promoción',
  fechaTexto: 'Martes 22 de diciembre de 2026',
  fechaCorta: '22 · DICIEMBRE · 2026',
  horaTexto: '12:00 m.',
  // 12:00 m. hora de Perú (UTC-5)
  fechaISO: '2026-12-22T12:00:00-05:00',
  lugar: 'Salón de Convenciones "VIRGO"',
  direccion: 'Av. Giraldez 1081, Huancayo',
  referencia: 'Altura del Obelisco',
  mapsUrl: 'https://maps.app.goo.gl/KAUkSa48gZNztWat9',
  vestimenta: 'Formal / Elegante',
  vestimentaDamas: 'Vestido de gala',
  vestimentaCaballeros: 'Terno elegante',
  whatsappRSVP: '51912935861',
  disenoUrl: 'https://wa.me/51969277412',
  catalogoUrl: 'https://cyp-catalogo-evento.vercel.app',
}

// Música: archivo oficial en public/assets/musica.m4a
export const CANCION = {
  titulo: 'El Fin del Mundo',
  artista: 'La La Love You (feat. Axolotes Mexicanos)',
  src: '/assets/musica.m4a',
}

export const MEDIA = {
  portada: '/assets/portada-sobre.jpg',
  videoApertura: '/assets/apertura-sobre.mp4',
  // El video de apertura trae su propio audio; en true se silencia para que suene solo la música.
  videoAperturaSilenciado: true,
  videoCalendario: '/assets/calendario-22.mp4',
  ubicacion: '/assets/local-virgo.jpg',
  marcoLaureles: '/assets/marco-laureles.jpg',
  fondoVinoLujo: '/assets/fondo-vino-lujo.jpg',
  birreteOro: '/assets/birrete-oro.jpg',
  texturaPapel: '/assets/textura-papel.jpg',
}

export const GALERIA = [
  {
    src: '/assets/galeria-salon.jpg',
    alt: 'El salón completo junto a la tutora',
    caption: 'Nuestra promoción completa',
    w: 1274,
    h: 1048,
  },
  {
    src: '/assets/galeria-piramide.jpg',
    alt: 'Integrantes de la promoción en el patio de Santa Isabel',
    caption: 'Orgullo isabelino',
    w: 1066,
    h: 1600,
  },
  {
    src: '/assets/galeria-companeros.jpg',
    alt: 'Compañeros con el uniforme del colegio',
    caption: 'Hermanos de aula',
    w: 1000,
    h: 1501,
  },
  {
    src: '/assets/galeria-parque.jpg',
    alt: 'El grupo con casacas en el parque',
    caption: 'Tardes inolvidables',
    w: 1280,
    h: 1164,
  },
  {
    src: '/assets/galeria-noche.jpg',
    alt: 'Alumnos y padres de familia reunidos de noche',
    caption: 'Familia S.H.A.N.H.E.T.',
    w: 1280,
    h: 720,
  },
]

export const PALETA_GALA = [
  { nombre: 'Borgoña', color: '#5A1424' },
  { nombre: 'Champán', color: '#D6B87A' },
  { nombre: 'Negro Gala', color: '#1E1B1C' },
  { nombre: 'Azul Noche', color: '#1B2A4A' },
  { nombre: 'Esmeralda', color: '#1F5342' },
  { nombre: 'Marfil', color: '#EAE1D0' },
]

export const AUTORIDADES = [
  { cargo: 'Directora', nombre: 'Mabel Canorio Cardenas' },
  { cargo: 'Tutora de Aula', nombre: 'Norma Condor De La Crúz' },
  { cargo: 'Padrino', nombre: 'Juan Salazar Jaime y esposa' },
]

export const JUNTA_PADRES = [
  { cargo: 'Presidenta', nombre: 'Reveca Quinto Torres' },
  { cargo: 'Vicepresidente', nombre: 'Felipe Constantino Boza Tito' },
  { cargo: 'Tesorera', nombre: 'Leydy Bendezu Cruzada' },
  { cargo: 'Secretaria', nombre: 'Lily Chipana de Momota' },
  { cargo: 'Fiscal', nombre: 'Nérida Ruiz Sánchez' },
]

export const JUNTA_ALUMNOS = [
  { cargo: 'Presidente', nombre: 'Diego Huaraca Bendezu' },
  { cargo: 'Tesorero', nombre: 'Smith Pomachahua Quiñones' },
  { cargo: 'Secretario', nombre: 'Mauricio Yucra Navarro' },
]

export const PROGRAMA = [
  'Inicio del programa especial',
  'Presentación de los integrantes de la promoción',
  'Presentación y saludo de la tutora de aula Norma Condor De La Crúz',
  'Palabras de un representante de la promoción',
  'Palabras de un representante de los padres de familia',
  'Presente del padrino del salón y padrinos personales',
  'Almuerzo especial',
]

export const INTEGRANTES = [
  'Aroni Huamani, Joshua Jorge',
  'Boza Yangali, Paul Martin',
  'Brañez Gago, Jairo Jhonner',
  'Cardenas Asto, Oliver Darwin',
  'Cardenas Huaman, Juan Daniel',
  'Davila Perez, Bill Antony',
  'Espinoza Ruiz, Diego Alexander',
  'Gamarra Quinto, Diego Sebastian',
  'Herrera Poma, Mauricio Gabriel',
  'Huamani Camac, Gabriel Amed',
  'Huaraca Bendezu, Diego Gianfranco',
  'Laurente Contreras, David Andy',
  'Llantoy Durand, Jhamil Percy',
  'Lozano Pocomo, Cristhian Ronald',
  'Mayhua Fernandez, Johan Carlos',
  'Medina Santiago, Isai Jose',
  'Meza Castro, Keanu Andriuz',
  'Momota Chipana, Kensey Alejandro',
  'Ospina Felices, Juan Felix',
  'Pascual Quinte, Gabriel Alexander',
  'Pomachahua Quiñones, Smith Mariano',
  'Pozo Ponce, Jose Renzo',
  'Quispe Huaman, Renzon Josuee',
  'Rojas Perez, Jharvi Juancito',
  'Ureta Matiche, Daniel Denis',
  'Vidal Rojas, Eric Neil',
  'Vila Condori, Gian Pol Samir',
  'Yangali Quispe, Sonyu',
  'Yucra Navarro, Mauricio Jose',
]
