import React from 'react';
import {
  ChakraProvider,
  extendTheme,
  withDefaultColorScheme,
} from '@chakra-ui/react';
import './App.css';
import Routes from '../../context/Routes';

const folioTheme = extendTheme(
  withDefaultColorScheme({
    colorScheme: 'teal',
  })
);

const App = () => {
  return (
    <ChakraProvider theme={folioTheme}>
      <Routes />
    </ChakraProvider>
  );
};

export default App;
