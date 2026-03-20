import { Outlet } from 'react-router-dom';
import styled from 'styled-components';

const Wrapper = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
`;

const Main = styled.main`
  flex: 1;
  min-height: 0;
  overflow: auto;
`;

export const ContainerLayout = () => (
  <Wrapper>
    <Main>
      <Outlet />
    </Main>
  </Wrapper>
);
