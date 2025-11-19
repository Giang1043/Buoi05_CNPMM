import axios from './axios.customize';

const createUserApi = (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = {
    name, email, password
  }

  return axios.post(URL_API, data)
}

const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = {
    email, password
  }

  return axios.post(URL_API, data)
}

const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return axios.get(URL_API)
}

// Forgot Password APIs
const sendOTPApi = (email) => {
  const URL_API = "/v1/api/forgot-password/send-otp";
  return axios.post(URL_API, { email })
}

const verifyOTPApi = (email, otp) => {
  const URL_API = "/v1/api/forgot-password/verify-otp";
  return axios.post(URL_API, { email, otp })
}

const resetPasswordApi = (email, newPassword, resetToken) => {
  const URL_API = "/v1/api/forgot-password/reset";
  return axios.post(URL_API, { email, newPassword, resetToken })
}

// Product APIs
const getProductsApi = (page = 1, limit = 10, category = null, search = null) => {
  const URL_API = "/v1/api/products";
  const params = new URLSearchParams();
  params.append('page', page);
  params.append('limit', limit);
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  
  return axios.get(`${URL_API}?${params.toString()}`);
}

const getProductsByCategoryApi = (categoryId, page = 1, limit = 12) => {
  const URL_API = `/v1/api/products/category/${categoryId}`;
  return axios.get(`${URL_API}?page=${page}&limit=${limit}`);
}

const getProductDetailApi = (productId) => {
  const URL_API = `/v1/api/products/${productId}`;
  return axios.get(URL_API);
}

const getCategoriesApi = () => {
  const URL_API = "/v1/api/categories";
  return axios.get(URL_API);
}

export {
  createUserApi,
  loginApi,
  getUserApi,
  sendOTPApi,
  verifyOTPApi,
  resetPasswordApi,
  getProductsApi,
  getProductsByCategoryApi,
  getProductDetailApi,
  getCategoriesApi
}
