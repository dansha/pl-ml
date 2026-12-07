import { GlobalConfig } from 'payload'

export const HeaderDef: GlobalConfig = {
  slug: 'header',
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'navLinks',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}
