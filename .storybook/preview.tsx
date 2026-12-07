import { definePreview } from '@storybook/nextjs-vite'
import '../src/app/globals.css'
import { fontVariables } from '../src/app/fonts'

document.documentElement.classList.add(...fontVariables.split(' '))

export default definePreview({
  addons: [],

  parameters: {
    a11y: { test: 'error' },
    options: {
      storySort: { order: ['Foundations', 'Components', ['Atoms', 'Molecules', 'Organisms']] },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});