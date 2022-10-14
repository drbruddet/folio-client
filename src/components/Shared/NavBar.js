import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Box,
  Flex,
  Stack,
  HStack,
  useColorModeValue,
  Button,
  Menu,
  MenuButton,
  Avatar,
  MenuList,
  MenuItem,
  Text,
  MenuDivider,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { ChevronDownIcon, HamburgerIcon, CloseIcon } from '@chakra-ui/icons';
import {
  IoSettingsOutline,
  IoWalletOutline,
  IoLogOutOutline,
} from 'react-icons/io5';
import Logo from 'components/Shared/Logo';
import ColorSwitchButton from 'components/Buttons/ColorSwitchButton';
import AuthService from 'services/auth.service';
import eventBus from 'hooks/eventBus';

const UserLinks = [
  { title: 'Dashboard', to: '/user/dashboard' },
  { title: 'Detail', to: '/user/detail' },
];

const NavLink = ({ children }) => (
  <Link to={children.to}>{children.title}</Link>
);

const NavBar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [showAdminBoard, setShowAdminBoard] = useState(false);
  const [currentUser, setCurrentUser] = useState(undefined);
  let location = useLocation();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    console.log(user);
    if (user) {
      setCurrentUser(user);
      setShowAdminBoard(user.isAdmin);
    }
  }, [location]);

  useEffect(() => {
    eventBus.on('logout', () => {
      console.log('logout in nav bar');
      setCurrentUser(undefined);
      setShowAdminBoard(false);
    });
  }, []);

  const logout = () => {
    AuthService.logout();
    setShowAdminBoard(false);
    setCurrentUser(undefined);
  };

  return (
    <Box
      as="nav"
      role="navigation"
      bg={useColorModeValue('gray.50', 'gray.900')}
      px={4}
    >
      <Flex h={16} alignItems={'center'} justifyContent={'space-between'}>
        {currentUser && (
          <IconButton
            size={'md'}
            icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
            aria-label={'Open Menu'}
            display={{ md: 'none' }}
            onClick={isOpen ? onClose : onOpen}
          />
        )}
        <HStack spacing={8} alignItems={'center'}>
          <Link to="/home">
            <Logo h={8} />
          </Link>
          {currentUser && !showAdminBoard && (
            <HStack
              as={'nav'}
              spacing={4}
              display={{ base: 'none', md: 'flex' }}
            >
              {UserLinks.map((link, index) => (
                <NavLink key={index}>{link}</NavLink>
              ))}
            </HStack>
          )}
        </HStack>
        <Flex alignItems={'center'}>
          <HStack as={'nav'} spacing={4}>
            <ColorSwitchButton />
            {!currentUser && (
              <Button>
                <Link to="/login">Log In</Link>
              </Button>
            )}
            {!currentUser && (
              <Button display={{ base: 'none', md: 'flex' }}>
                <Link to="/signup">Sign up</Link>
              </Button>
            )}
          </HStack>
          {currentUser && (
            <Box ml={4}>
              <Menu isLazy>
                <MenuButton
                  as={Button}
                  cursor={'pointer'}
                  minW={0}
                  rightIcon={<ChevronDownIcon />}
                >
                  <HStack>
                    <Avatar
                      size={'xs'}
                      src={
                        'https://imgs.search.brave.com/sqN-46wNVFwaTa7aQxJXHnuHs5ReRh2sZXDdVkg_zeU/rs:fit:980:980:1/g:ce/aHR0cHM6Ly9jZG4u/b25saW5ld2ViZm9u/dHMuY29tL3N2Zy9p/bWdfMTYyMzg2LnBu/Zw'
                      }
                    />
                    <Text>{currentUser.username}</Text>
                  </HStack>
                </MenuButton>

                <MenuList>
                  <Link to="/user/profile">
                    <MenuItem icon={<IoSettingsOutline />}>Profile</MenuItem>
                  </Link>
                  {!showAdminBoard && (
                    <MenuItem icon={<IoWalletOutline />}>Wallet</MenuItem>
                  )}
                  <MenuDivider />
                  <Link to="/login" onClick={logout}>
                    <MenuItem icon={<IoLogOutOutline />}>LogOut</MenuItem>
                  </Link>
                </MenuList>
              </Menu>
            </Box>
          )}
        </Flex>
      </Flex>
      {isOpen ? (
        <Box pb={4} display={{ md: 'none' }}>
          <Stack as={'nav'} spacing={4}>
            {UserLinks.map((link1, index) => (
              <NavLink key={index}>{link1}</NavLink>
            ))}
          </Stack>
        </Box>
      ) : null}
    </Box>
  );
};

export default NavBar;
