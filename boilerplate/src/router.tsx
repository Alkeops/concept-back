import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ContainerLayout } from '@/common/components';
import Prototype from '@/prototype';

export const Router = () => {
  return (
    <BrowserRouter basename={'/'}>
      <Routes>
        <Route element={<ContainerLayout />}>
          <Route path="/" element={<Prototype />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
