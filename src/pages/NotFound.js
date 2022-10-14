import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Heading, Text, Button, Flex } from '@chakra-ui/react';

const NotFound = () => {
  return (
    <Flex minH={'80vh'} align={'center'} justify={'center'}>
      <Box textAlign="center" py={10} px={6}>
        <Heading
          display="inline-block"
          as="h1"
          size="4xl"
          bgGradient="linear(to-r, gray.400, gray.600)"
          backgroundClip="text"
        >
          Lost your way ?
        </Heading>
        <Text fontSize="30px" mt={3} mb={2} as="h2">
          404 Ooops!
        </Text>
        <Text color={'gray.500'} mb={6}>
          The page you're looking for does not seem to longer exist
        </Text>

        <Link to="/">
          <Button>Go to Home</Button>
        </Link>
      </Box>
    </Flex>
  );
};

export default NotFound;
