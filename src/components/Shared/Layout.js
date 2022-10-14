import { Flex } from '@chakra-ui/react';
import React, { useEffect } from 'react';
import NavBar from 'components/Shared/NavBar';
import AuthVerify from 'hooks/auth-verify';
import AuthService from 'services/auth.service';

import eventBus from 'hooks/eventBus';

const Layout = ({ children }) => {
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
    <Flex direction="column" flex="1">
      <NavBar />
      <Flex as="main" role="main" direction="column" flex="1" py="5" px={5}>
        {children}
      </Flex>
      <AuthVerify logout={logout} />
    </Flex>
  );
};

export default Layout;
