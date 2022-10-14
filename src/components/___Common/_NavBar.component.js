/*import React, { useContext } from 'react';
import {
  Box,
  Flex,
  HStack,
  useDisclosure,
  useColorModeValue,
  useBreakpointValue,
} from '@chakra-ui/react';
import { IoSettingsOutline, IoWalletOutline } from 'react-icons/io5';
import Logo from './NavBarLogo.component';
import MenuLinks from './NavBarMenuLinks.component';
import DropdownMenu from './NavBarDropdownMenu.component';
import { ThemeButton, HamburgerIconButton } from './NavBarButtons.component';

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
const dropDownLinks = [{ title: '', data: profileLinks }];

export default function NavBar() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, md: false });
  const displayDesktop = { base: 'none', md: 'flex' };
  const displayMobile = { base: 'flex', md: 'none' };

  return (
    <Box bg={useColorModeValue('gray.100', 'gray.900')} px={4}>
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        {isAuth && (
          <HamburgerIconButton
            isOpen={isOpen}
            onOpen={onOpen}
            onClose={onClose}
          />
        )}
        <HStack spacing={8} alignItems={'center'}>
          <Logo />
          {isAuth && <MenuLinks links={userLinks} display={displayDesktop} />}
        </HStack>
        <Flex alignItems={'center'}>
          <HStack as={'nav'} spacing={4}>
            <ThemeButton />
            <MenuLinks
              links={[signIn]}
              display={displayMobile}
              pt={[0, 0, 0, 0]}
            />

            {isAuth ? (
              <Box display={displayDesktop}>
                <DropdownMenu
                  title={user.username}
                  avatarUrl={avatarUrl}
                  links={dropDownLinks}
                />
              </Box>
            ) : (
              <MenuLinks links={[signIn, signUp]} display={displayDesktop} />
            )}
          </HStack>
        </Flex>
      </Flex>
      {isOpen ? (
        <Box pb={4} display={{ md: 'none' }} as={'nav'}>
          <MenuLinks links={userLinks} isMobile={isMobile} />
          <MenuLinks links={profileLinks} isMobile={isMobile} isLast="true" />
        </Box>
      ) : null}
    </Box>
  );
}
*/
