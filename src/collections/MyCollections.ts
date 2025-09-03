import type { CollectionConfig } from 'payload'

export const MyCollections: CollectionConfig = {
  slug: 'my-collections',
  auth: false,
  fields: [
    {
      name: 'f1',
      type: 'text',
    },
  ],
}
