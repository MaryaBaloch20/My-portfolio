export type Category = 'Web' | 'Apps' | 'Brands'

// Images are served from Framer's image CDN (same files as the Framer site).
export const FRAMER_IMAGES = 'https://framerusercontent.com/images/'

export const imageUrl = (file: string, size?: number) =>
  size ? `${FRAMER_IMAGES}${file}?scale-down-to=${size}` : `${FRAMER_IMAGES}${file}`

export const links = {
  bookCall: 'https://cal.com/maryabaloch',
  x: 'https://x.com/maryacreates',
  linkedin: 'https://www.linkedin.com/in/maryabaloch20/',
  whatsapp: 'https://wa.link/defm8a',
  upwork: 'https://www.upwork.com/freelancers/~01dc0bfd4283568d79',
}

export const portrait = '9h2WTlo0rNvrh2g8TXNhFGpc.jpeg'
export const aboutBackground = 'sPT6U5NNl3iAsHQjgPY4fYRwxI.jpg'

export const filters = ['All', 'Web', 'Apps', 'Brands'] as const
export type Filter = (typeof filters)[number]


export type Testimonial = {
  quote: string
  name: string
  role: string
  photo: string
  logo: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Marya was great to work with on our product's redesign. Excellent work. Super fast turn around. Perfectly on brand. Great communication. Took direction and translated to specifically what we asked for. Will hire again",
    name: 'Johnathan Dryhurst',
    role: 'CEO - Invoice My Clients',
    photo: imageUrl('lypxH0wHoTVJW4nGtnjN4RQic.webp'),
    logo: imageUrl('NM7vHDcQZiuro1ckaRy6xut5Pok.png', 512),
  },
  {
    quote:
      "Marya was excellent to work with. I'll definitely be hiring her again for future projects. She asked excellent questions and made time to always respond promptly to my messages. Her design skills are great as well...",
    name: 'Wesly Chang',
    role: 'CEO at Automatica11y',
    photo: '/avatars/wesly-person.png',
    logo: '/avatars/wesly-logo.png',
  },
  {
    quote:
      '... She brought creativity, delivered clean, well-designed pages, and offered valuable suggestions that improved the final result. Communication was smooth, with regular feedback loops that kept things efficient and on track. Highly recommended!',
    name: 'Saurabh Motwani',
    role: 'Founder - Stealthgram',
    photo: '/avatars/saurabh-person.png',
    logo: '/avatars/saurabh-logo.png',
  },
  {
    quote:
      "Marya completed the overall project very quickly. She followed all the instructions, so the result was exactly what I wanted! Great job! She is very talented and skilled designer, everything was delivered on time and we're happy with the results.",
    name: 'Varya Vaulina',
    role: 'LD - Basis Vectors Capital',
    photo: '/avatars/varya-person.png',
    logo: '/avatars/varya-logo.png',
  },
  {
    quote:
      "had a great experience with Marya! Super helpful and responsive -Solution Oriented. Her design skills are great as well. She was able to design new components in Figma that look and feel like the existing design with very little context. I'm impressed!",
    name: 'Caroline Najjar',
    role: 'Founder - Glowstream',
    photo: '/avatars/caroline-person.png',
    logo: '/avatars/caroline-logo.png',
  },
]

export const experience = [
  { company: 'Upwork', role: 'Top Rated Product Designer', years: '2024-NOW' },
  { company: 'Zanger Digitals', role: 'Product Designer', years: '2025-NOW' },
  { company: 'Ken Duit Inc.', role: 'Lead UI/UX Designer', years: '2024-26' },
  { company: 'MUET', role: 'Research Assistant', years: '2023-24' },
  { company: 'Paint Your Memory', role: 'UI Designer', years: '2021-22' },
]

