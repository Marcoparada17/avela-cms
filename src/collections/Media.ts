import type { CollectionConfig } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',

  admin: {
    group: 'Content',
    useAsTitle: 'filename', // ✅ NECESARIO para que no se borre el upload
    defaultColumns: ['filename', 'alt'], // ✅ Mejora visibilidad en el admin
  },

  access: {
    read: () => true,
  },

  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    mimeTypes: ['image/*'],
    imageSizes: [], // puedes agregar tamaños si luego los necesitas
    adminThumbnail: undefined, // opcional, pero deja esto en undefined si no tienes `sizes`
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
  ],
}
