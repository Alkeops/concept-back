import { FC, ReactNode } from 'react';
import styled, { css } from 'styled-components';

export type TLabeledValueProps = {
  label: string;
  value: string | ReactNode;
  variation?: string;
};

export const LabeledValue: FC<TLabeledValueProps> = ({ label, value, variation }) => {
  return (
    <LabeledValueContainer variation={variation}>
      <Label>{label}</Label>
      {typeof value === 'string' ? <Value>{value}</Value> : value}
    </LabeledValueContainer>
  );
};

const Label = styled.span`
  color: var(--clr-ink-weak);
  font-size: 12px;
  font-weight: 400;
  @media (min-width: 1440px) {
    font-size: 13px;
  }
`;

const Value = styled.span`
  font-weight: 700;
  font-size: 14px;
  color: var(--clr-ink);
  @media (min-width: 1440px) {
    font-size: 15px;
  }
`;

const LabeledValueContainer = styled.div<{ variation?: TLabeledValueProps['variation'] }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: center;
  justify-content: center;
  align-items: center;
  ${({ variation }) => variation !== 'default' && variantStyles[variation || 'default']};
`;

const variantStyles: { [key in NonNullable<TLabeledValueProps['variation']>]: ReturnType<typeof css> } = {
  default: css``
};
