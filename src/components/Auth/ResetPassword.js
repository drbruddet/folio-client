import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FormErrorMessage,
  FormControl,
  Alert,
  AlertIcon,
  AlertDescription,
  Button,
  Box,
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
import { Toast } from 'components/Shared/Notifications';

const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .required('Confirm Password is required')
    .oneOf([yup.ref('password'), null], 'Confirm Password does not match'),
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
        <Heading
          size={useBreakpointValue({
            base: 'xs',
            md: 'sm',
          })}
        >
          Set a new Password
        </Heading>
        <HStack spacing="1" justify="center">
          <Text color="muted">Remember your password?</Text>
          <Button variant="link" colorScheme="blue">
            <Link to="/login">Log In</Link>
          </Button>
        </HStack>
      </Stack>
    </Stack>
  );
};

const ResetPassword = () => {
  let navigate = useNavigate();
  const { id, token } = useParams();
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
      await AuthService.resetPassword(id, token, values.password);
      navigate('/login');
      Toast({
        title: 'Success!',
        description:
          'Your new password is now changed! Please Log In using it.',
        status: 'success',
      });
    } catch (err) {
      console.log(err);
      const resMessage =
        (err.response && err.response.data && err.response.data.message) ||
        err.message ||
        err.toString();
      setMessage(resMessage);
    }
  };

  const FormControlPasswords = () => {
    return (
      <>
        <FormControl isInvalid={errors.password}>
          <PasswordField
            isInvalid={errors.password}
            {...register('password')}
          />
          <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
        </FormControl>
        <FormControl isInvalid={errors.confirmPassword} isRequired>
          <PasswordField
            isInvalid={errors.confirmPassword}
            label="Confirm Password"
            id="confirmPassword"
            {...register('confirmPassword')}
          />
          <FormErrorMessage>{errors.confirmPassword?.message}</FormErrorMessage>
        </FormControl>
      </>
    );
  };

  return (
    <Container
      maxW="lg"
      py={{ base: '8', md: '10' }}
      px={{ base: '2', sm: '8' }}
    >
      <Stack spacing="8">
        <Header />
        <Box
          py={{ base: '0', sm: '8' }}
          px={{ base: '4', sm: '10' }}
          bg={useBreakpointValue({ base: 'transparent', sm: 'bg-surface' })}
          boxShadow={{
            base: 'none',
            sm: useColorModeValue('md', 'md-dark'),
          }}
          borderRadius={{ base: 'none', sm: 'xl' }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing="5">
              <FormControlPasswords />
              <Button w="100%" isLoading={isSubmitting} type="submit">
                Save new Password
              </Button>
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

export default ResetPassword;
