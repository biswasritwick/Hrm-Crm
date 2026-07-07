import type { GlobalConfig } from 'payload'

import { FormBlock } from '@/blocks/Form/config'
import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { revalidateModal } from './hooks/revalidateModal'

export const Modal: GlobalConfig = {
  slug: 'modal',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Forms',
  },
  fields: [
    {
      type: 'upload',
      relationTo: 'media',
      name: 'modalBg',
      label: 'Modal Background',
    },
    {
      type: 'richText',
      name: 'content',
      label: 'Content',
      editor: lexicalEditor({
        features: ({ defaultFeatures }) => [
          ...defaultFeatures,
          BlocksFeature({
            blocks: [FormBlock],
          }),
        ],
      }),
    },
  ],
  hooks: {
    afterChange: [revalidateModal],
  },
}
