import { createStandaloneToast } from '@chakra-ui/react';

const { toast } = createStandaloneToast();

export const Toast = ({ title, description, status, duration }) => {
  toast({
    title: title,
    position: 'bottom-right',
    description: description,
    status: status || 'error',
    duration: duration || 5000,
    isClosable: true,
  });
};

// guillaumeledadi

export const ToastHTTP = ({ err }) => {
  console.log(err);
  let title =
    err.response.data.message._message ||
    `${err.response.status} - ${err.response.statusText}` ||
    'Request Error';
  let description = 'An Error Occured, please contact your administrator';
  /*
  if (err.response.data.message.errors) {
    let innerErr = err.response.data.message.errors;
    let arrErr = '';
    for (const property in innerErr) {
      arrErr += `[${innerErr[property].value}]: ${innerErr[property].message}\n`;
    }
    description = arrErr;
  } else if (err.response.data.message) {
    description = err.response.data.message;
  }*/

  toast({
    position: 'bottom-right',
    title: title,
    description: description,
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
