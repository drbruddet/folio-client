import React from 'react';
import { Box, Text, HStack } from '@chakra-ui/react';
import Logo from './Logo.component';

export default function NaBarLogo(props) {
  return (
    <Box {...props}>
      <HStack>
        <Logo h={8} />
        <Text fontSize="lg" fontWeight="bold">
          FolioApp
        </Text>
        >
      </HStack>
    </Box>
  );
}
