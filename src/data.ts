export type Category = 'Web' | 'Apps' | 'Brands'

export type Project = {
  image: string
  width: number
  height: number
  category: Category
}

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

// Same order as the Framer site's "All" grid.
export const projects: Project[] = [
  { image: 'e1b4a1CopNoqDtJ0OraQ59T5quc.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'WBKEGASZSQTXRudfI2fGlgobc.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'ydIyJqXBY9WZHFwJxHOzhPKX5JU.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'DyipfsuqAXcRLmyPpTuWSgr5Y.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'Z5FpgbRVZf65x7iV5mBCX0phGg.png', width: 1500, height: 1110, category: 'Web' },
  { image: 'pZjwq5sWSiB2xLqU9OylvvXuOA.png', width: 2708, height: 2016, category: 'Brands' },
  { image: '8xnL008w685nky2H5jwGppJNw5I.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'G7yViIliDpQY9206m1DtdDHKkU.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'CIwxgueT0pzE0u1U0CjIkuKPs.png', width: 2708, height: 2016, category: 'Apps' },
  { image: '1FPRbleqMPi54BVyNxDXGj7WlI.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'tFJYjiT0kE7dtpG4gLa6lbJ8u4M.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'Qd8qOqfOKDM7fsKyiGE03WM7m8.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'wcXlqa9FTfdADUfj80OiMPelOtI.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'YOxuueVNNIL0BWOSS45oypg3U.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'AXoo12y2KAqLJ0BNg3EJ6PFTEI.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'mkiO4IE2d5Vudw9PA5kj6xmR23I.png', width: 2708, height: 2016, category: 'Apps' },
  { image: '8duxZ58Bbpwsw39TUzcXkMED9I.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'F57R6JiBxBxTZvfRlhbhi6QbKDs.png', width: 2708, height: 2016, category: 'Apps' },
  { image: '94yHIlykSGWsPnLYORUb1tPno.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'WzuF2vMqStQMBRO2bPy6GCmr1Qk.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'M33aFJuNkxNbgm0wizF4vF1W8.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'v4QaI4iFhsrmgzsj0ZLc9k8513k.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'wOpM7DcNEwXEBPJbPunVafpRLW8.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'FgCJNR6O5MrRnLPv8nO7pXbp8s.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'TXtyyKue22n2v2sAhLXpg3465pY.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'BlcE5BRbKnbMmq6HSFw7VuAWzzc.png', width: 2708, height: 2016, category: 'Apps' },
  { image: '2KxxjsRVIAsusIcHuunD2iaW6N8.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'H3b75gLhhIIMhtI3D0bEIST3mQ.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'jNKKc7ZfLFa7oX9gKFf2pk1Yc.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'yiOCR0VKP6ptlaU1EkS5YRGD7ro.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'VMEzlA9jquSVvfruUSS1vtyFyAk.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'VnxvKmyKjkvscpgbHpwXDIoQah4.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'NM0k76e1pHaapvgzKXtuyqmDSZg.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'YAoYj7SV3uovUxsPP9o8194o.png', width: 2708, height: 2016, category: 'Web' },
  { image: '0gjWySrBMqNDXTkt2ML82VrgeXo.png', width: 2708, height: 2016, category: 'Apps' },
  { image: '4W6M195wz07gZuu6650lHZDY5Jw.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'CYylm6E7JZX03QSxWQa1SIWXFAg.png', width: 2708, height: 2016, category: 'Web' },
  { image: '1T1OeWn5dQMYRcdakxxT0iULS64.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'hSlQZdvl9018GwTVC97mu8UhsEU.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'a250dG9jGRTLET15JBkYxKmGNY.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'xA9xyrEbKwLlBhMdlmnaVKziw.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'mBk8mPjnpbCX1VgMgk1Vj4EM6Kg.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'dubJl8XlBAtvu5KZsFe0TgjcdY.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'xZA0GfisI5YvmKkeETQcJRu4I.png', width: 2708, height: 2016, category: 'Apps' },
  { image: 'vKMgBKadTrSGAXDdQJW273Q8no.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'MRb9HCKSaR6k9uTi222aWrrBA0.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'iGyyNoRgFgCF3aI8wvAjRwAzjN0.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'lWVzioQxnPIpFvMX1BYtuSCvB94.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'ZvrAR7c6MlIp2wtJPEYr6egZap0.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'hC4MrIJXN9G6D1jVGI9mXd0aQ.png', width: 2708, height: 2016, category: 'Brands' },
  { image: '4eRn7BV7sJqemojmqWsKpiXXF4o.png', width: 2708, height: 2016, category: 'Brands' },
  { image: 'z1XKp8Tdbnmv4xoSSD1q52pHhxg.png', width: 3200, height: 2400, category: 'Apps' },
  { image: 'Z9mSSaSLno8pFjtE9ZfbMOPeiEc.png', width: 3200, height: 2400, category: 'Web' },
  { image: 'W2XGMs95N5ifMKNq3S2yW5wCdD0.png', width: 1600, height: 1200, category: 'Web' },
  { image: 'zXlidbz6QT5z4FrPc5pGJsR7k.png', width: 2708, height: 2016, category: 'Web' },
  { image: 'uUR89z1aeJvbXzL3jQS4KoxYKOg.png', width: 1920, height: 1440, category: 'Apps' },
  { image: 'brmwc56XQf2LfhbHpI1J74Xfw.jpg', width: 4400, height: 3300, category: 'Apps' },
  { image: 'hifv9UN2QbktEkYgGwgdFbqdx7M.png', width: 1920, height: 1440, category: 'Web' },
]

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

// Case studies, in the order they show on the Case studies page.
// To add one: add an entry here. `image` is the mockup's address (leave it
// out to show a blank placeholder until the mockup is ready).
export type CaseStudy = {
  name: string
  line: string
  image?: string
}

export const caseStudies: CaseStudy[] = [
  { name: 'Case study one', line: 'One line on the project and what it changed' },
  { name: 'Case study two', line: 'One line on the project and what it changed' },
  { name: 'Case study three', line: 'One line on the project and what it changed' },
  { name: 'Case study four', line: 'One line on the project and what it changed' },
  { name: 'Case study five', line: 'One line on the project and what it changed' },
  { name: 'Case study six', line: 'One line on the project and what it changed' },
  { name: 'Case study seven', line: 'One line on the project and what it changed' },
]
