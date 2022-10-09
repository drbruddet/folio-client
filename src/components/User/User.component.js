import React from 'react';
import { Outlet } from 'react-router-dom';

const User = () => {
  return (
    <div>
      <p>Should always render for user routes</p>
      <Outlet />
    </div>
  );
};

export default User;
