import { ReactNode, useState } from 'react';
import styled from 'styled-components';

export const FloatLabel = ({ children, label, value }: { children: ReactNode; label: string; value: string }) => {
  const [focus, setFocus] = useState(false);

  return (
    <FloatLabelWrapper onBlur={() => setFocus(false)} onFocus={() => setFocus(true)}>
      {children}
      <Label $hasValue={!!(focus || (value && value.length !== 0))}>{label}</Label>
    </FloatLabelWrapper>
  );
};

const FloatLabelWrapper = styled.div`
  position: relative;
  max-height: max-content;
`;

const Label = styled.label<{ $hasValue: boolean }>`
  font-size: 12px;
  font-weight: 400;
  position: absolute;
  pointer-events: none;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  transition: 0.2s ease all;
  color: var(--clr-ink-weak);
  ${({ $hasValue }) => $hasValue && `top: 4px; font-size: 10px; transform: translateY(0);`};
`;
