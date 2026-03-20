import { Spin } from 'antd';
import styled from 'styled-components';

export const Loading = ({ opacity, information }: { opacity?: number; information?: string }) => {
  return (
    <LoadingContainer opacity={opacity}>
      {information && <StyledInfo>{information}</StyledInfo>}
      <Spin size="large" />
    </LoadingContainer>
  );
};

const LoadingContainer = styled.div<{ opacity?: number }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  background-color: ${({ opacity }) => `rgba(255, 255, 255, ${opacity ? opacity / 100 : 0.8})`};
  z-index: 3;
`;

const StyledInfo = styled.span`
  font-size: 16px;
  font-weight: 500;
  text-align: center;
  max-width: 520px;
`;
