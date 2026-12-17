export const mediaKitIntro = {
  title: 'Everything You Need to Tell Our Story',
  description:
    'A downloadable collection of official company assets for journalists, partners and content creators.'
}

// icon: logo | screenshots | boilerplate | guidelines
// tone: blue | lime | pink | black  (card color)
// href: link to the file (put files in your public folder, e.g. `${import.meta.env.BASE_URL}media-kit/logos.zip`)
export const mediaKitItems = [
  {
    id: 'logos',
    icon: 'logo',
    tone: 'blue',
    title: 'Brand Logo',
    description: 'Official logos',
    detail: 'PNG, SVG and transparent versions',
    cta: 'Download logos',
    href: '#'
  },
  {
    id: 'screenshots',
    icon: 'screenshots',
    tone: 'lime',
    title: 'Product screenshots',
    description: 'High-resolution platform and app images',
    detail: '',
    cta: 'Download screenshots',
    href: '#'
  },
  {
    id: 'boilerplate',
    icon: 'boilerplate',
    tone: 'pink',
    title: 'Company boilerplate',
    description: 'Official short company description for media publications',
    detail: '',
    cta: 'Download company description',
    href: '#'
  },
  {
    id: 'guidelines',
    icon: 'guidelines',
    tone: 'black',
    title: 'Brand guidelines',
    description: 'Brand colours, typography and logo usage',
    detail: '',
    cta: 'Download guidelines',
    href: '#'
  }
]