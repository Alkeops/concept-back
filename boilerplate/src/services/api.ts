import axios, { AxiosError } from 'axios';
import { AppStorage } from '@/shared/interfaces/hosts.interfaces';

const axiosApiInstance = axios.create();

export const createApiInstance = (baseUrl: string, infoData: AppStorage) => {
  const userId = infoData.dataUser ? infoData.dataUser.id : 1;
  axiosApiInstance.interceptors.request.use(async (config) => {
    config.headers['User-Id'] = userId;
    config.headers['User-Email'] = infoData.dataUser?.email;
    config.headers.Authorization = `Bearer ${infoData.tokenClaims}`;
    config.baseURL = `${baseUrl}/cauth/api/turbo`;
    return config;
  });
  axiosApiInstance.interceptors.response.use(
    (response) => {
      if (!response) throw new Error('404');
      return response;
    },
    (error) => {
      if (error instanceof AxiosError && error.response?.status === 500) {
        return Promise.reject(error);
      }
      throw error;
    }
  );
};

export { axiosApiInstance as API };
