import { createStandaloneToast } from '@chakra-ui/react';

const { toast } = createStandaloneToast();

export const Toast = ({ title, description, status, duration }) => {
  toast({
    title: title,
    position: 'top-right',
    description: description,
    status: status || 'error',
    duration: duration || 5000,
    isClosable: true,
  });
};

export const ToastHTTP = (err) => {
  let error =
    (err.response && err.response.data && err.response.data.message) ||
    err.message ||
    err.toString();
  let title = 'An Error Occured';

  if (error.errors) {
    title = error._message;
    let msg = '';
    for (const key in error.errors) {
      msg += `${error.errors[key].message}\n`;
    }
    error = msg;
  }

  toast({
    title: title,
    position: 'top-right',
    description: error,
    status: 'error',
    duration: 5000,
    isClosable: true,
  });
};

const Notifications = {
  Toast,
  ToastHTTP,
};

export default Notifications;
