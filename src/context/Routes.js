import React from 'react';
import { Routes, Route } from 'react-router-dom';
// Common Routes
import NotFound from 'pages/NotFound';
// Public Website
import Home from 'pages/Home';
// AUth Relative
import Login from 'components/Auth/Login';
import SignUp from 'components/Auth/SignUp';
import ForgotPassword from 'components/Auth/ForgotPassword';
import ResetPassword from 'components/Auth/ResetPassword';
import Welcome from 'components/Auth/Welcome';

// User Related
import User from 'components/User/User';
import { UserBoard } from 'components/User/DashBoard';
import Profile from 'components/User/Profile';

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route exact path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:id/:token" element={<ResetPassword />} />
      <Route path="/confirm/:token" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      <Route path="user" element={<User />}>
        <Route path="profile" element={<Profile />} />
        <Route path="dashboard" element={<UserBoard />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Router;
