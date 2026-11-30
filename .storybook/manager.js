import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';
import config from '../app/config.json';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandTitle: `${config.name} Components`,
  },
});
