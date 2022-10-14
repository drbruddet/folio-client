import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FormErrorMessage,
  FormLabel,
  FormControl,
  Input,
  Button,
  Box,
  Checkbox,
  Alert,
  AlertIcon,
  AlertDescription,
  Container,
  IconButton,
  useBreakpointValue,
  useColorModeValue,
  Heading,
  HStack,
  Stack,
  Flex,
  Spacer,
  Text,
} from '@chakra-ui/react';
import { GrPowerReset } from 'react-icons/gr';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import AuthService from 'services/auth.service';
import Logo from 'components/Shared/Logo';
import PasswordField from 'components/Auth/PasswordField';

const schema = yup.object().shape({
  username: yup
    .string()
    .min(6, 'Username must be at least 6 characters')
    .max(32, 'Username must not exceed 32 characters')
    .required('Username is required'),
  email: yup.string().required('Email is required').email('Email is invalid'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .required('Confirm Password is required')
    .oneOf([yup.ref('password'), null], 'Confirm Password does not match'),
  acceptTerms: yup.bool().oneOf([true], 'Accept Terms is required'),
});

const SignUpHeader = (props) => {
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
          Sign up to your account
        </Heading>
        <HStack spacing="1" justify="center">
          <Text color="muted">Already have an account?</Text>
          <Button variant="link" colorScheme="blue">
            <Link to="/login">LogIn</Link>
          </Button>
        </HStack>
      </Stack>
    </Stack>
  );
};

const SignUpSuccessContainer = () => {
  return (
    <Container maxW={'3xl'}>
      <Stack
        as={Box}
        textAlign={'center'}
        spacing={{ base: 8, md: 14 }}
        py={{ base: 20, md: 32 }}
      >
        <Logo />
        <Heading
          fontWeight={600}
          fontSize={{ base: '2xl', sm: '4xl', md: '6xl' }}
          lineHeight={'110%'}
        >
          Folio App thanks you <br />
          <Text as={'span'} color={'teal.400'}>
            for your subscription!
          </Text>
        </Heading>
        <Text color={'gray.500'}>
          Now, plase check the mail box your entered to suscribe! <br />
          We will send you a confirmation link. Please follow the instructions
          to finalize your subsription.
        </Text>
      </Stack>
    </Container>
  );
};

const SignUp = () => {
  const [successful, setSuccessful] = useState(false);
  const [message, setMessage] = useState('');

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (values) => {
    setMessage('');
    setSuccessful(false);
    try {
      await AuthService.signup(values.username, values.email, values.password);
      setSuccessful(true);
    } catch (err) {
      console.log(err);
      const resMessage =
        (err.response &&
          err.response.data &&
          err.response.data.message.message) ||
        (err.response && err.response.data && err.response.data.message) ||
        err.message ||
        err.toString();
      setMessage(resMessage);
      setSuccessful(false);
    }
  };

  const FormControlUserName = () => {
    return (
      <FormControl isInvalid={errors.username} isRequired>
        <FormLabel htmlFor="username">Username</FormLabel>
        <Input id="username" {...register('username')} />
        <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
      </FormControl>
    );
  };

  const FormControlEmail = () => {
    return (
      <FormControl isInvalid={errors.email} isRequired>
        <FormLabel htmlFor="email">Email</FormLabel>
        <Input id="email" {...register('email')} />
        <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
      </FormControl>
    );
  };

  const FormControlPasswords = () => {
    return (
      <>
        <FormControl isInvalid={errors.password} isRequired>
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

  const FormControlAcceptTerms = () => {
    return (
      <FormControl isInvalid={errors.acceptTerms}>
        <Checkbox
          id="acceptTerms"
          {...register('acceptTerms')}
          isInvalid={errors.acceptTerms}
        >
          Accept terms
        </Checkbox>
        <FormErrorMessage pb="4">
          {errors.acceptTerms?.message}
        </FormErrorMessage>
      </FormControl>
    );
  };

  const bg = useBreakpointValue({ base: 'transparent', sm: 'bg-surface' });
  const useColorMode = useColorModeValue('md', 'md-dark');

  return (
    <Box>
      {!successful ? (
        <Container
          maxW="lg"
          py={{ base: '8', md: '10' }}
          px={{ base: '2', sm: '8' }}
        >
          <Stack spacing="8">
            <SignUpHeader />
            <Box
              py={{ base: '0', sm: '8' }}
              px={{ base: '4', sm: '10' }}
              bg={bg}
              boxShadow={{
                base: 'none',
                sm: useColorMode,
              }}
              borderRadius={{ base: 'none', sm: 'xl' }}
            >
              <form onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing="5">
                  <FormControlUserName />
                  <FormControlEmail />
                  <FormControlPasswords />
                  <FormControlAcceptTerms />
                </Stack>
                <FormControl mt={4}>
                  <Flex>
                    <Box w="85%">
                      <Button w="100%" isLoading={isSubmitting} type="submit">
                        Sign Up
                      </Button>
                    </Box>
                    <Spacer w="5%" />
                    <Box w="10%">
                      <IconButton
                        w="100%"
                        aria-label="Reset Form"
                        disabled={isSubmitting}
                        onClick={reset}
                        variant="ghost"
                        colorScheme="gray"
                        icon={<GrPowerReset />}
                      />
                    </Box>
                  </Flex>
                </FormControl>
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
      ) : (
        <Box>
          <SignUpSuccessContainer />
        </Box>
      )}
    </Box>
  );
};

export default SignUp;
