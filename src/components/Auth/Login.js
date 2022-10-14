import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FormErrorMessage,
  FormLabel,
  FormControl,
  Alert,
  AlertIcon,
  AlertDescription,
  Input,
  Button,
  Box,
  Checkbox,
  Container,
  useBreakpointValue,
  useColorModeValue,
  Heading,
  HStack,
  Stack,
  Text,
} from '@chakra-ui/react';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import AuthService from 'services/auth.service';
import Logo from 'components/Shared/Logo';
import PasswordField from 'components/Auth/PasswordField';

const schema = yup.object().shape({
  username: yup
    .string()
    .min(6, 'Username Or Email must be at least 6 characters')
    .required('Username is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const LoginHeader = (props) => {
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
        <Heading
          size={useBreakpointValue({
            base: 'xs',
            md: 'sm',
          })}
        >
          Sign in to your account
        </Heading>
        <HStack spacing="1" justify="center">
          <Text color="muted">Don't have an account?</Text>
          <Button variant="link" colorScheme="blue">
            <Link to="/signup">Sign up</Link>
          </Button>
        </HStack>
      </Stack>
    </Stack>
  );
};

const Login = (props) => {
  let navigate = useNavigate();
  const [message, setMessage] = useState('');

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (values) => {
    setMessage('');

    try {
      await AuthService.login(values.username, values.password);
      navigate('/user/dashboard');
      //window.location.reload();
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
      <Stack spacing="8">
        <LoginHeader />
        <Box
          py={{ base: '0', sm: '8' }}
          px={{ base: '4', sm: '10' }}
          bg={useBreakpointValue({ base: 'transparent', sm: 'bg-surface' })}
          boxShadow={{ base: 'none', sm: useColorModeValue('md', 'md-dark') }}
          borderRadius={{ base: 'none', sm: 'xl' }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing="6">
              <Stack spacing="5">
                <FormControl isInvalid={errors.username} isRequired>
                  <FormLabel htmlFor="username">Username or Email</FormLabel>
                  <Input id="username" {...register('username')} />
                  <FormErrorMessage>
                    {errors.username?.message}
                  </FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={errors.password} isRequired>
                  <PasswordField {...register('password')} />
                  <FormErrorMessage>
                    {errors.password?.message}
                  </FormErrorMessage>
                </FormControl>
              </Stack>
              <HStack justify="space-between">
                <Checkbox defaultChecked>Remember me</Checkbox>
                <Button variant="link" colorScheme="blue" size="sm">
                  <Link to="/forgot-password">Forgot password?</Link>
                </Button>
              </HStack>
              <Stack spacing="6">
                <Button
                  mt={4}
                  isLoading={isSubmitting}
                  type="submit"
                  w={'full'}
                  maxW={'md'}
                >
                  Sign In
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
        </Box>
      </Stack>
    </Container>
  );
};

export default Login;
