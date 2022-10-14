import React, { useEffect } from 'react';
import { ChakraProvider } from '@chakra-ui/react';
import Layout from 'components/Shared/Layout';
import Routes from 'context/Routes';
import Official from 'theme/official';
import AuthService from 'services/auth.service';

import eventBus from 'hooks/eventBus';

const App = () => {
  useEffect(() => {
    eventBus.on('logout', () => {
      logout();
    });
    return () => {
      eventBus.remove('logout');
    };
  }, []);

  const logout = () => {
    AuthService.logout();
  };

  return (
    <ChakraProvider theme={Official} resetCSS="true">
      <Layout>
        <Routes />
      </Layout>
    </ChakraProvider>
  );
};

export default App;
