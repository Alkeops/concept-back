import { FC, ReactNode } from 'react';
import { Tooltip } from 'antd';
import styled, { css } from 'styled-components';

export type TInputMask = {
  onClick?: () => void;
  label?: string;
  value: string;
  children?: ReactNode;
  disabled?: boolean;
};

export const InputMask: FC<TInputMask> = ({ children, label, onClick, value, disabled }) => {
  return (
    <InputMaskContainer onClick={disabled ? undefined : onClick} $disabled={disabled}>
      <Label>
        {label} {label && value ? ':' : null}
      </Label>
      <Tooltip title={value}>
        <Value>{value}</Value>
      </Tooltip>
      <Icon>{children}</Icon>
    </InputMaskContainer>
  );
};

const InputMaskContainer = styled.div<{ onClick?: () => void; $disabled?: boolean }>`
  align-items: center;
  display: flex;
  left: 0;
  min-height: 2rem;
  padding: 0 0.75rem;
  position: absolute;
  right: 0;
  top: 0;
  z-index: 2;
  height: 100%;
  ${({ onClick, $disabled }) =>
    (!onClick || $disabled) &&
    css`
      pointer-events: none;
    `};
  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0;
      visibility: hidden;
    `};
`;

const Label = styled.span`
  color: #6a696e !important;
  font-size: 14px;
  font-weight: 400;
  white-space: nowrap;
`;

const Value = styled.span`
  font-size: 14px;
  font-weight: 700;
  margin-left: 4px;
  max-width: 75%;
  overflow: hidden;
  pointer-events: all;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #2e2c36;
  position: relative;
  &::first-letter {
    text-transform: uppercase;
  }
`;

const Icon = styled.div`
  color: var(--clr-ink-weak);
  cursor: pointer;
  display: grid;
  font-size: 16px;
  margin-left: auto;
  place-items: center;
  .anticon-delete {
    background: white !important;
  }
`;
