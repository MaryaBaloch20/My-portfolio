// The editor at maryadesigns.com/keystatic (also /admin). Each collection
// below is one kind of content; its fields are the form you fill in.
// Saving writes JSON files into content/ (and images into public/) as a
// commit on GitHub, and Vercel rebuilds the site from them.
import { collection, config, fields } from '@keystatic/core'

const image = (label: string, dir: string, description?: string) =>
  fields.image({ label, description, directory: `public/images/${dir}`, publicPath: `/images/${dir}/` })

export default config({
  storage: { kind: 'github', repo: 'MaryaBaloch20/My-portfolio' },
  ui: { brand: { name: 'Marya Baloch' } },
  collections: {
    work: collection({
      label: 'Work',
      slugField: 'title',
      path: 'content/work/*',
      format: { data: 'json' },
      columns: ['category', 'order'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', description: 'For you only, it names the item in this list.' },
        }),
        category: fields.select({
          label: 'Category',
          description: 'Which filter on the Work page shows it.',
          options: [
            { label: 'Web', value: 'Web' },
            { label: 'Apps', value: 'Apps' },
            { label: 'Brands', value: 'Brands' },
          ],
          defaultValue: 'Web',
        }),
        order: fields.integer({
          label: 'Order',
          description: 'Lower numbers show first. Older work uses 10, 20, 30 and so on, so 0 puts new work at the top.',
          defaultValue: 0,
        }),
        image: image('Image', 'work', 'The picture shown on the Work page.'),
        video: fields.file({
          label: 'Video (optional)',
          description: 'Plays in place of the image, muted and looping. MP4 works best.',
          directory: 'public/videos/work',
          publicPath: '/videos/work/',
        }),
        framerImage: fields.text({
          label: 'Framer image (older work only)',
          description: 'Older work still loads its picture from the Framer site. Leave empty for new work.',
        }),
        width: fields.integer({ label: 'Width (older work only)', description: 'Leave empty for new work.' }),
        height: fields.integer({ label: 'Height (older work only)', description: 'Leave empty for new work.' }),
      },
    }),
    caseStudies: collection({
      label: 'Case studies',
      slugField: 'name',
      path: 'content/case-studies/*',
      format: { data: 'json' },
      columns: ['order'],
      schema: {
        name: fields.slug({
          name: { label: 'Name', description: 'Shows on the card and as the page title.' },
          slug: { label: 'Page address', description: 'The end of the link, like maryadesigns.com/case-studies/this-part.' },
        }),
        line: fields.text({ label: 'One-line result', description: 'Shows under the card and in Google.' }),
        order: fields.integer({ label: 'Order', description: 'Lower numbers show first.', defaultValue: 0 }),
        cover: image('Card mockup', 'case-studies', 'The picture on the Case studies page. 4:3 works best.'),
        role: fields.text({ label: 'Your role' }),
        result: fields.text({ label: 'Result', multiline: true }),
        hero: image('Top image', 'case-studies', 'The big picture at the top of the case study. 16:9 works best.'),
        body: fields.blocks(
          {
            text: {
              label: 'Text',
              itemLabel: (props) => props.fields.heading.value || 'Text',
              schema: fields.object({
                heading: fields.text({ label: 'Heading' }),
                paragraphs: fields.text({
                  label: 'Paragraphs',
                  description: 'Leave an empty line between paragraphs.',
                  multiline: true,
                }),
              }),
            },
            image: {
              label: 'Image',
              schema: fields.object({
                image: image('Image', 'case-studies'),
                caption: fields.text({ label: 'Caption (optional)' }),
              }),
            },
            imagePair: {
              label: 'Two images side by side',
              schema: fields.object({
                left: image('Left image', 'case-studies'),
                right: image('Right image', 'case-studies'),
              }),
            },
            imageGrid: {
              label: 'Image grid',
              schema: fields.array(image('Image', 'case-studies'), { label: 'Images' }),
            },
            numbers: {
              label: 'Numbers',
              schema: fields.array(
                fields.object({
                  value: fields.text({ label: 'Number', description: 'Like 40% or 3x.' }),
                  label: fields.text({ label: 'What it means' }),
                }),
                { label: 'Numbers', itemLabel: (props) => props.fields.value.value || 'Number' },
              ),
            },
            imageNote: {
              label: 'Image with a note',
              schema: fields.object({
                image: image('Image', 'case-studies'),
                heading: fields.text({ label: 'Heading' }),
                note: fields.text({ label: 'Note', multiline: true }),
              }),
            },
          },
          { label: 'Page sections', description: 'Add sections in any order.' },
        ),
      },
    }),
  },
})
