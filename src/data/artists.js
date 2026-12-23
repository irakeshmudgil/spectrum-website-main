// Shared artist data used across Search, Category, and Home pages

export const SAMPLE_ARTISTS = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: 'Rajesh Kapoor',
  specialty: 'Commercial Photography · Digital Photography',
  location: 'New Delhi, India',
  category: ['Music', 'Photography', 'Visual & Fine Arts', 'Tattoo Art', 'Film & Theatre',
    'Graphics & Animation', 'Performance Art', 'Writing & Poetry', 'Fashion Design'][i % 9],
  tags: ['Singer', 'Rapper', 'Guitarist', 'DJ', 'Violinist', 'Drummer', 'Comedian', 'Musician', 'Makeup Artist', 'Tattoo Artist'],
}))

export const CATEGORY_SECTIONS = {
  Music: [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'POPULAR SINGERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'TOP SONGWRITERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'DEMANDING INSTRUMENTALS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'DISCOVER MUSIC PRODUCTION', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'TRENDING DJ', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  Photography: [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'PORTRAIT PHOTOGRAPHERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'WEDDING PHOTOGRAPHY', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'COMMERCIAL PHOTOGRAPHY', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Visual & Fine Arts': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'PAINTERS & ILLUSTRATORS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'DIGITAL ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'SCULPTORS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Tattoo Art': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'TRADITIONAL TATTOO', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'MINIMALIST TATTOO', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Film & Theatre': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'ACTORS & PERFORMERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'DIRECTORS & WRITERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Graphics & Animation': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'MOTION DESIGNERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: '3D ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Performance Art': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'STAND-UP COMEDIANS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'DANCERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Writing & Poetry': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'POETS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'SPOKEN WORD ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
  'Fashion Design': [
    { title: 'FEATURED ARTISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'STYLISTS', artists: SAMPLE_ARTISTS.slice(0, 5) },
    { title: 'COSTUME DESIGNERS', artists: SAMPLE_ARTISTS.slice(0, 5) },
  ],
}
