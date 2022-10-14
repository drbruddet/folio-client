import {
  FormControl,
  FormLabel,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  useDisclosure,
  useMergeRefs,
} from '@chakra-ui/react';
import React, { forwardRef, useRef } from 'react';
import { HiEye, HiEyeOff } from 'react-icons/hi';

const PasswordField = forwardRef((props, ref) => {
  const { isOpen, onToggle } = useDisclosure();
  const inputRef = useRef(null);
  const mergeRef = useMergeRefs(inputRef, ref);

  const onClickReveal = () => {
    onToggle();

    if (inputRef.current) {
      inputRef.current.focus({
        preventScroll: true,
      });
    }
  };

  return (
    <FormControl isInvalid={props.isInvalid} isRequired>
      <FormLabel htmlFor={props.htmlFor || props.id || 'password'}>
        {props.label || 'Password'}
      </FormLabel>
      <InputGroup>
        <InputRightElement>
          <IconButton
            variant="link"
            aria-label={isOpen ? 'Mask password' : 'Reveal password'}
            icon={isOpen ? <HiEyeOff /> : <HiEye />}
            onClick={onClickReveal}
          />
        </InputRightElement>
        <Input
          id={props.id || 'password'}
          pr="4.5rem"
          ref={mergeRef}
          name={props.name || props.id || 'password'}
          type={isOpen ? 'text' : 'password'}
          autoComplete="current-password"
          {...props}
        />
      </InputGroup>
    </FormControl>
  );
});

PasswordField.displayName = 'PasswordField';

export default PasswordField;
