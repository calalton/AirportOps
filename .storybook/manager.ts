import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'AirportOps',
    brandUrl: '/',
    brandImage: "/brand/wordmark.svg",
    brandTarget: '_self',
    colorPrimary: '#3f8fc7',
    colorSecondary: '#3f8fc7',
    appBorderRadius: 16,
  }),
})
