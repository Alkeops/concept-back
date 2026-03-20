import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { notification } from 'antd';
import i18next from 'i18next';
import { FC, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export const ReactQueryProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { t } = useTranslation('');
  const [api, contextHolder] = notification.useNotification({ maxCount: 1 });

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { refetchOnWindowFocus: false, retry: false, gcTime: 1000, staleTime: 1000 }
    }
  });

  const handleError = (err: any) => {
    const responseError = err?.response?.data?.status_error;
    const translateCode = `notifications.errors.${responseError || err.code}`;
    const message = t(
      i18next.exists(translateCode) ? `${translateCode}.message` : 'notifications.errors.default.message'
    );
    const description = t(
      i18next.exists(translateCode) ? `${translateCode}.description` : 'notifications.errors.default.description'
    );
    api.error({ message, description });
  };

  queryClient.getMutationCache().config.onError = handleError;
  queryClient.getQueryCache().config.onError = handleError;

  return (
    <QueryClientProvider client={queryClient}>
      {contextHolder}
      {children}
      {import.meta.env.DEV && <ReactQueryDevtools buttonPosition="bottom-left" />}
    </QueryClientProvider>
  );
};
