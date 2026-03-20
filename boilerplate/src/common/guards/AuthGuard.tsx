import { useAppStorage } from '@/services/auth.service';
import { Spin } from 'antd';
import { Outlet } from 'react-router-dom';

export const AuthGuard = () => {
  const { data: user, isLoading, isError } = useAppStorage();

  if (!user || isLoading || isError) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    );
  }
  if (user) return <Outlet />;
  return null;
};
