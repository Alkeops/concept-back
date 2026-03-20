import { forwardRef } from 'react';
import { Input, InputProps, InputRef } from 'antd';
import styled from 'styled-components';
import { MF_NAME } from '@/shared/base.constants';

const StyledInput = styled(Input)<InputProps>`
  && {
    border: 1px solid var(--clr-line-border);
    border-radius: 0.5rem;
    border-radius: 8px;
    &::placeholder {
      color: #6a696e;
      font-size: 12px;
      font-weight: 400;
    }

    &:active,
    &:hover,
    &:focus {
      border: 1px solid var(--clr-ink);
      box-shadow: none;
    }
    &.${MF_NAME}-input-status-error {
      border: 1px solid var(--clr-error);
    }
  }
`;

export const InputText = forwardRef<InputRef, InputProps>((antdInputProps, ref) => {
  return <StyledInput ref={ref} {...antdInputProps} />;
});
InputText.displayName = 'InputText';
