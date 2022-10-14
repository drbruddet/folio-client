import React, { useState, useEffect } from 'react';
import {
  Table,
  Tbody,
  Tr,
  Td,
  TableCaption,
  TableContainer,
  Editable,
  EditablePreview,
  Input,
  EditableInput,
  Spacer,
  Container,
  IconButton,
  useEditableControls,
  ButtonGroup,
  Flex,
  useColorModeValue,
  Tooltip,
} from '@chakra-ui/react';
import { EditIcon, CheckIcon, CloseIcon } from '@chakra-ui/icons';

import AuthService from 'services/auth.service';
import UserService from 'services/user.service';
import Notifications from 'components/Shared/Notifications';

const Profile = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentUserName, setCurrentUserName] = useState(null);
  const [currentEmail, setCurrentEmail] = useState(null);

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setCurrentUserName(user.username);
      setCurrentEmail(user.email);
    }
  }, []);

  const handleSubmit = async (newValue, field) => {
    var data = {};
    data[field] = newValue;

    if (newValue !== currentUser[field]) {
      try {
        await UserService.updateById(currentUser.id, data);
        Notifications.Toast({
          title: 'User modified successfully',
          description: `Your new ${field} is now ${newValue}`,
          status: 'success',
        });
      } catch (err) {
        console.log(err);
        Notifications.ToastHTTP(err);
        if (field === 'username') {
          setCurrentUserName(currentUser[field]);
        } else if (field === 'email') {
          setCurrentEmail(currentUser[field]);
        }
        throw err;
      }
    }
  };

  const useBlockColorModeValue = useColorModeValue('gray.100', 'gray.700');

  const EditableControls = () => {
    const {
      isEditing,
      getSubmitButtonProps,
      getCancelButtonProps,
      getEditButtonProps,
    } = useEditableControls();

    return isEditing ? (
      <ButtonGroup justifyContent="center" size="sm" ml={4} mt={1}>
        <IconButton
          colorScheme="green"
          icon={<CheckIcon />}
          {...getSubmitButtonProps()}
        />
        <IconButton icon={<CloseIcon />} {...getCancelButtonProps()} />
      </ButtonGroup>
    ) : (
      <IconButton
        size="sm"
        ml={4}
        icon={<EditIcon />}
        {...getEditButtonProps()}
      />
    );
  };

  return (
    <Container maxW="container.xl">
      <TableContainer padding="4">
        {currentUser && (
          <Table variant="simple">
            <TableCaption
              placement="top"
              fontWeight={500}
              textTransform={'uppercase'}
              fontSize={18}
            >
              Personal details.
            </TableCaption>
            <Tbody>
              <Tr>
                <Td>User ID</Td>
                <Td>{currentUser.id}</Td>
              </Tr>
              <Tr>
                <Td>Username</Td>
                <Td>
                  <Editable
                    textAlign="left"
                    defaultValue={currentUserName}
                    isPreviewFocusable={true}
                    selectAllOnFocus={false}
                    onSubmit={(event) => handleSubmit(event, 'username')}
                  >
                    <Flex my={-2} mx={-4}>
                      <Tooltip label="Click to edit">
                        <EditablePreview
                          py={2}
                          px={4}
                          _hover={{
                            background: useBlockColorModeValue,
                          }}
                        />
                      </Tooltip>
                      <Input as={EditableInput} />
                      <Spacer />
                      <EditableControls />
                    </Flex>
                  </Editable>
                </Td>
              </Tr>
              <Tr>
                <Td>Email</Td>
                <Td>
                  <Editable
                    textAlign="left"
                    defaultValue={currentEmail}
                    isPreviewFocusable={true}
                    selectAllOnFocus={false}
                    onSubmit={(event) => handleSubmit(event, 'email')}
                  >
                    <Flex my={-2} mx={-4}>
                      <Tooltip label="Click to edit">
                        <EditablePreview
                          py={2}
                          px={4}
                          _hover={{
                            background: useBlockColorModeValue,
                          }}
                        />
                      </Tooltip>
                      <Input as={EditableInput} />
                      <Spacer />
                      <EditableControls />
                    </Flex>
                  </Editable>
                </Td>
              </Tr>
              <Tr>
                <Td>Web Token</Td>
                <Td>
                  {currentUser.accessToken.substring(0, 20)} ...{' '}
                  {currentUser.accessToken.substr(
                    currentUser.accessToken.length - 20
                  )}
                </Td>
              </Tr>
            </Tbody>
          </Table>
        )}
      </TableContainer>
    </Container>
  );
};

export default Profile;
