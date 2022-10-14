import {
  extendTheme,
  theme as base,
  withDefaultColorScheme,
} from '@chakra-ui/react';
import '@fontsource/palanquin';

const Official = extendTheme(
  {
    fonts: {
      heading: `palanquin, ${base.fonts?.heading}`,
      body: `palanquin, ${base.fonts?.body}`,
    },
  },
  withDefaultColorScheme({
    //colorScheme: 'teal',
  })
);

export default Official;
