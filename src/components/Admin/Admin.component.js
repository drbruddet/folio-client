import React from 'react';
import { Outlet } from 'react-router-dom';

const Admin = () => {
  return (
    <div>
      <p>Should always render for admin routes</p>
      <Outlet />
    </div>
  );
};

export default Admin;
