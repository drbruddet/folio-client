import React from 'react';
import {
  Box,
  Flex,
  HStack,
  useDisclosure,
  useColorModeValue,
} from '@chakra-ui/react';
import {
  IoSettingsOutline,
  IoWalletOutline,
  IoLogOutOutline,
} from 'react-icons/io5';
import Logo from './Logo.component';
import MenuLinks from './MenuLinks.component';
import DropdownMenu from './DropdownMenu.component';
import { ThemeButton, HamburgerIconButton } from './Buttons.component';

const username = 'User';
const avatarUrl =
  'https://oasys.ch/wp-content/uploads/2019/03/photo-avatar-profil.png?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=b616b2c5b373a80ffc9636ba24f7a4a9';

const userLinks = [
  {
    name: 'Dashboard',
    path: '/user/dashboard',
    colorScheme: 'purple',
    variant: 'ghost',
  },
  {
    name: 'Assets',
    path: '/user/list',
    colorScheme: 'purple',
    variant: 'ghost',
  },
];
const profileLinks = [
  { name: 'Profile', path: '/user/profile', icon: <IoSettingsOutline /> },
  { name: 'My Accounts', path: '/user/accounts', icon: <IoWalletOutline /> },
];
const signIn = {
  name: 'Sign In',
  path: '/signin',
  variant: 'outline',
  place: 'right',
};
const signUp = { name: 'Sign Up', path: '/signup', place: 'right' };
const signOut = {
  name: 'Sign Out',
  path: '/signout',
  icon: <IoLogOutOutline />,
};

const dropDownLinks = [
  { title: '', data: profileLinks },
  { title: '', data: [signOut] },
];

export default function NavBar() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box bg={useColorModeValue('gray.100', 'gray.900')} px={4}>
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        <HamburgerIconButton
          isOpen={isOpen}
          onOpen={onOpen}
          onClose={onClose}
        />
        <HStack spacing={8} alignItems={'center'}>
          <Logo />
          <MenuLinks links={userLinks} display={{ base: 'none', md: 'flex' }} />
        </HStack>
        <Flex alignItems={'center'}>
          <HStack as={'nav'} spacing={4}>
            <ThemeButton />
            <MenuLinks
              links={[signIn]}
              display={{ base: 'flex', md: 'none' }}
              pt={[0, 0, 0, 0]}
            />
            <MenuLinks
              links={[signIn, signUp]}
              display={{ base: 'none', md: 'flex' }}
            />
            <Box display={{ base: 'none', md: 'flex' }}>
              <DropdownMenu
                title={username}
                avatarUrl={avatarUrl}
                links={dropDownLinks}
              />
            </Box>
          </HStack>
        </Flex>
      </Flex>
      {isOpen ? (
        <Box pb={4} display={{ md: 'none' }} as={'nav'}>
          <MenuLinks links={userLinks} isMobile="true" />
          <MenuLinks links={profileLinks} isMobile="true" isLast="true" />
        </Box>
      ) : null}
    </Box>
  );
}
