import type { CollectionConfig } from 'payload'

export const Channels: CollectionConfig = {
  slug: 'channels',
  fields: [
    {
      name: 'href',
      type: 'text',
    },
    {
      name: 'toastMessage',
      type: 'text',
    },
    {
      name: 'iconName',
      type: 'text',
    },
    {
      name: 'iconBackgroundColor',
      type: 'text',
    },
    {
      name: 'caption',
      type: 'text',
    },
    {
      name: 'badgeText',
      type: 'text',
    },
    {
      name: 'subCaption',
      type: 'text',
    },
    {
      name: 'description',
      type: 'text',
    },
  ],
}
