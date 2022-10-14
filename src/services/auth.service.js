import axios from 'hooks/http-common';
import TokenService from './token.service';

const login = (username, password) => {
  return axios
    .post(`/signin`, {
      username,
      password,
    })
    .then((response) => {
      if (response.data.accessToken) {
        TokenService.setUser(response.data);
      }

      return response.data;
    })
    .catch((err) => {
      console.log(err);
      throw err;
    });
};

const logout = () => {
  TokenService.removeUser();
};

const signup = (username, email, password) => {
  return axios.post(`/signup`, {
    username,
    email,
    password,
  });
};

const confirmUser = (token) => {
  return axios
    .get(`/confirm/${token}`)
    .then((response) => {
      return response.data;
    })
    .catch((err) => {
      throw err;
    });
};

const forgotPassword = (email) => {
  return axios
    .post(`/forgot-password`, { email })
    .then((response) => {
      return response.data;
    })
    .catch((err) => {
      throw err;
    });
};

const resetPassword = (id, token, password) => {
  return axios
    .post(`/reset-password`, { id, token, password })
    .then((response) => {
      return response.data;
    })
    .catch((err) => {
      throw err;
    });
};

const getCurrentUser = () => {
  //return TokenService.getUser();
  return JSON.parse(localStorage.getItem('user'));
};

const AuthService = {
  signup,
  login,
  logout,
  confirmUser,
  forgotPassword,
  resetPassword,
  getCurrentUser,
};

export default AuthService;
