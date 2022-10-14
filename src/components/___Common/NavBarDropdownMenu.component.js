import React from 'react';
import { Link } from 'react-router-dom';
import {
  Avatar,
  HStack,
  Button,
  Menu,
  Text,
  MenuButton,
  MenuGroup,
  MenuList,
  MenuItem,
  MenuDivider,
} from '@chakra-ui/react';
import { IoLogOutOutline } from 'react-icons/io5';
import { ChevronDownIcon } from '@chakra-ui/icons';

const DropdownMenu = ({ title, avatarUrl, links }) => {
  return (
    <Menu isLazy>
      <MenuButton
        as={Button}
        cursor={'pointer'}
        rightIcon={<ChevronDownIcon />}
      >
        <HStack>
          <Avatar size={'xs'} src={avatarUrl} />
          <Text>{title}</Text>
        </HStack>
      </MenuButton>
      <MenuList>
        {links.map((block, index) => (
          <div key={index}>
            {block.title.length > 0 ? (
              <MenuGroup title={block.title}>
                {block.data.map((item, idx) => (
                  <Link to={item.path} key={idx}>
                    <MenuItem icon={item.icon}>{item.name}</MenuItem>
                  </Link>
                ))}
              </MenuGroup>
            ) : (
              <div>
                {block.data.map((item, idx) => (
                  <Link to={item.path} key={idx}>
                    <MenuItem icon={item.icon}>{item.name}</MenuItem>
                  </Link>
                ))}
              </div>
            )}
            {index < links.length - 1 && <MenuDivider />}
            <MenuDivider />
            <Link to="/signin">
              <MenuItem icon={<IoLogOutOutline />}>Sign Out</MenuItem>
            </Link>
          </div>
        ))}
      </MenuList>
    </Menu>
  );
};

export default DropdownMenu;
