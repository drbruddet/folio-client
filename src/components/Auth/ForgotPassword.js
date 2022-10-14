import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FormErrorMessage,
  FormLabel,
  FormControl,
  Input,
  Button,
  Box,
  Alert,
  AlertIcon,
  AlertDescription,
  Container,
  useColorModeValue,
  Heading,
  Stack,
  Text,
  HStack,
} from '@chakra-ui/react';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import AuthService from 'services/auth.service';
import Logo from 'components/Shared/Logo';

const schema = yup.object().shape({
  email: yup.string().required('Email is required').email('Email is invalid'),
});

const Header = (props) => {
  return (
    <Stack spacing="6">
      <Logo />
      <Stack
        spacing={{
          base: '2',
          md: '3',
        }}
        textAlign="center"
      >
        <Heading lineHeight={1.1} fontSize={{ base: '2xl', md: '3xl' }}>
          Forgot your password?
        </Heading>
        <Text
          fontSize={{ base: 'sm', sm: 'md' }}
          color={useColorModeValue('gray.800', 'gray.400')}
        >
          You&apos;ll get an email with a reset link
        </Text>
      </Stack>
    </Stack>
  );
};

const RememberPassword = ({ ...props }) => {
  return (
    <HStack spacing="1" {...props}>
      <Text as={'span'} color={'gray.600'}>
        Remember your password ?
      </Text>
      <Button variant="link" colorScheme="blue">
        <Link to="/login">LogIn</Link>
      </Button>
    </HStack>
  );
};

const BlockEmailSent = () => {
  return (
    <Stack p={10} spacing="6">
      <Logo />
      <Stack
        spacing={{
          base: '2',
          md: '3',
        }}
        textAlign="center"
      >
        <Heading
          fontWeight={600}
          fontSize={{ base: '2xl', sm: '4xl', md: '6xl' }}
          lineHeight={'110%'}
        >
          Email Sent!
        </Heading>
        <Text as={'span'} color={'gray.400'}>
          Please check your email box for instructions.
        </Text>
        <RememberPassword justify="center" />
      </Stack>
    </Stack>
  );
};

const ForgotPassword = (props) => {
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    return () => {
      setIsSent(false);
    };
  }, []);

  const onSubmit = async (values) => {
    setMessage('');

    try {
      await AuthService.forgotPassword(values.email);
      reset();
      setIsSent(true);
    } catch (err) {
      console.log(err);
      const resMessage =
        (err.response && err.response.data && err.response.data.message) ||
        err.message ||
        err.toString();
      setMessage(resMessage);
    }
  };

  return (
    <Container
      maxW="lg"
      py={{ base: '8', md: '10' }}
      px={{ base: '0', sm: '8' }}
    >
      {!isSent ? (
        <Stack p={10} spacing="6">
          <Header />
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing="6">
              <Stack spacing="5">
                <FormControl isInvalid={errors.email} isRequired>
                  <FormLabel htmlFor="email">Email</FormLabel>
                  <Input id="email" {...register('email')} />
                  <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
                </FormControl>
              </Stack>
              <Stack spacing="6">
                <Button
                  isLoading={isSubmitting}
                  type="submit"
                  w={'full'}
                  maxW={'md'}
                >
                  Reset My Password
                </Button>
              </Stack>
            </Stack>
          </form>
          {message && (
            <Alert status="error" mt={6}>
              <AlertIcon />
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}
          <RememberPassword justify="right" />
        </Stack>
      ) : (
        <BlockEmailSent />
      )}
    </Container>
  );
};

export default ForgotPassword;
