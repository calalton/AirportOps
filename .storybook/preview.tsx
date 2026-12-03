import { definePreview } from '@storybook/nextjs-vite'

export default definePreview({
  addons: [],
  parameters: {
    options: {
      storySort: { order: ['Atoms', 'Molecules', 'Organisms'] },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});