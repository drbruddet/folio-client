import { Link } from 'react-router-dom';
import { Stack, Button, VStack, Box, HStack, Divider } from '@chakra-ui/react';

const NavLink = ({ children }) => (
  <Link to={children.path}>
    <Button {...children}>{children.name}</Button>
  </Link>
);

const NavLinkMobile = ({ children }) => (
  <Box w="100%" p={4} alignItems="base">
    <HStack>
      {children.icon}
      <Link to={children.path}>{children.name}</Link>
    </HStack>
  </Box>
);

const MenuLinks = ({ links, children, isMobile, isLast, ...props }) => {
  return (
    <>
      {isMobile ? (
        <>
          <VStack>
            {links.map((link, index) => (
              <NavLinkMobile width="100%" colorSheme="grey" key={index}>
                {link}
              </NavLinkMobile>
            ))}
          </VStack>
          {!isLast ? <Divider /> : null}
        </>
      ) : (
        <Stack
          spacing={4}
          align="center"
          as={'nav'}
          justify={['center', 'space-between', 'flex-end', 'flex-end']}
          direction={['column', 'row', 'row', 'row']}
          pt={props.pt ? props.pt : [4, 4, 0, 0]}
          display={props.display}
        >
          {links.map((link, index) => (
            <NavLink key={index}>{link}</NavLink>
          ))}
        </Stack>
      )}
    </>
  );
};

export default MenuLinks;
