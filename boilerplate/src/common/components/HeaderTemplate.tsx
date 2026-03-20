import { ReactNode } from 'react';
import styled from 'styled-components';
export const HeaderTemplate = ({ className, children }: { className?: string; children: ReactNode }) => {
  return (
    <Container className={className}>
      <HeaderSection className={'header-section-template'}>{children}</HeaderSection>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

const HeaderSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 20px;
  min-height: 70px;
  border-bottom: 1.4px solid #6a696e1a;
  & > span {
    font-size: 24px;
    font-weight: 700;
  }
`;
