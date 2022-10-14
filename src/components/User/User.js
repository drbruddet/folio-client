import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import UserService from 'services/user.service';
import AuthService from 'services/auth.service';
import eventBus from 'hooks/eventBus';

const User = () => {
  let navigate = useNavigate();
  const [content, setContent] = useState('');

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    console.log('user in USER Layout: ', user);
    if (!user) {
      eventBus.dispatch('logout');
      navigate('/login');
    }
    UserService.getUserBoard().then(
      (response) => {
        setContent(response.data);
      },
      (error) => {
        console.log(error);
        if (error.response && error.response.status === 403) {
          eventBus.dispatch('logout');
        }
      }
    );
  }, []);

  return (
    <>
      {content}
      <Outlet />
    </>
  );
};

export default User;
