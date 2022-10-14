import axios from 'hooks/http-common';

const getPublicContent = () => {
  return axios.get(`/all`);
};

const getUserBoard = () => {
  return axios.get(`/user`);
};

const updateById = (id, values) => {
  return axios.patch(`/user/${id}`, values);
};

const getAdminBoard = () => {
  return axios.get(`/admin`);
};

const UserService = {
  getPublicContent,
  getUserBoard,
  getAdminBoard,
  updateById,
};

export default UserService;
