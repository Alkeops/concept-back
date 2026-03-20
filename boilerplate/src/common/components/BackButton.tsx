import { LeftOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import React from 'react';

const StyledButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--clr-primary);
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  &:hover {
    opacity: 0.8;
  }
`;

interface BackButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

export const BackButton: React.FC<BackButtonProps> = ({ onClick, children }) => (
  <StyledButton onClick={onClick} type="button">
    <LeftOutlined />
    {children}
  </StyledButton>
);
