import React from 'react';
import { Routes as Router, Route } from 'react-router-dom';
// Common Routes
import Layout from '../components/common/Layout.component';
import NotFound from '../components/common/NotFound.component';
// Public Website
import Public from '../components/Public/Public.component';
import SignIn from '../components/Auth/SignIn.component';
import SignUp from '../components/Auth/SignUp.component';
// User Related
import User from '../components/User/User.component';
import { DashBoard as UserBoard } from '../components/User/DashBoard.component';
import Profile from '../components/User/Profile.component';
// Admin Related
import Admin from '../components/Admin/Admin.component';
import { DashBoard as AdminBoard } from '../components/Admin/DashBoard.component';

const Routes = () => {
  return (
    <Router>
      <Route exact path="/" element={<Layout />}>
        <Route path="/" element={<Public />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="user" element={<User />}>
          <Route path="dashboard" element={<UserBoard />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="admin" element={<Admin />}>
          <Route path="dashboard" element={<AdminBoard />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Router>
  );
};

export default Routes;
