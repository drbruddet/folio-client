import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Heading,
  Stack,
  Text,
  VStack,
  HStack,
  Button,
} from '@chakra-ui/react';

import AuthService from 'services/auth.service';
import Logo from 'components/Shared/Logo';

const BlockIsConfirmed = () => {
  return (
    <Box>
      <Heading
        fontWeight={600}
        fontSize={{ base: '2xl', sm: '4xl', md: '6xl' }}
        lineHeight={'110%'}
      >
        Your Account has been confrmed!
        <br />
        <Text as={'span'} color={'gray.400'}>
          Welcome to the App!
        </Text>
      </Heading>
      <HStack spacing="1" justify="center" mt={4}>
        <Text color="muted">
          You can now
          <Button ml={2}>
            <Link to="/login">LogIn</Link>
          </Button>
        </Text>
      </HStack>
    </Box>
  );
};

const BlockError = ({ message }) => {
  return (
    <Box>
      <Heading
        fontWeight={600}
        fontSize={{ base: '2xl', sm: '4xl', md: '6xl' }}
        lineHeight={'110%'}
      >
        Error!
      </Heading>
      <VStack spacing="4" justify="center" mt={4}>
        <Text color="muted">{message}</Text>
        <Button ml={2}>
          <Link to="/signup">Sign Up Again</Link>
        </Button>
      </VStack>
    </Box>
  );
};

const Welcome = () => {
  var { token } = useParams();
  const [successful, setSuccessful] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    async function startFetching() {
      try {
        await AuthService.confirmUser(token);
        setSuccessful(true);
      } catch (err) {
        console.log(err);
        setSuccessful(false);
        const resMessage =
          (err.response && err.response.data && err.response.data.message) ||
          err.message ||
          err.toString();
        setMessage(resMessage);
      }
    }

    if (!ignore) {
      startFetching();
    }

    return () => {
      ignore = true;
    };
  }, [token]);

  return (
    <Container maxW={'3xl'}>
      <Stack
        as={Box}
        textAlign={'center'}
        spacing={{ base: 5, md: 8 }}
        py={{ base: 20, md: 32 }}
      >
        <Logo />
        {successful ? <BlockIsConfirmed /> : <BlockError message={message} />}
      </Stack>
    </Container>
  );
};

export default Welcome;
