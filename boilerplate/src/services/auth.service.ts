import { mockAppStorage } from '@/mocks/app-storage.mock';
import { isDevelopment } from '@/shared/base.constants';
import { AppStorage } from '@/shared/interfaces/hosts.interfaces';
import { useQuery } from '@tanstack/react-query';
import { useLayoutEffect } from 'react';
import { createApiInstance } from './api';
import { isLocal, isStaging } from '@/shared/config.dev';

enum AuthEnum {
  APP_STORAGE = 'APP_STORAGE'
}

export const useAppStorage = () => {
  const getAppStorage = async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const storageData = JSON.parse(localStorage.getItem('app_storage') || 'null') as AppStorage;
    const userData = isDevelopment ? mockAppStorage : storageData;
    if ((isLocal || isStaging) && !storageData) localStorage.setItem('app_storage', JSON.stringify(userData));
    return userData;
  };

  const query = useQuery({
    queryKey: [AuthEnum.APP_STORAGE],
    queryFn: getAppStorage,
    staleTime: 1000 * 60 * 15,
    gcTime: 1000 * 60 * 15
  });

  useLayoutEffect(() => {
    if (query.data && Object.keys(query.data).length) {
      createApiInstance(query.data.baseUrl, query.data);
    }
  }, [query.isSuccess, query.data]);

  return query;
};
