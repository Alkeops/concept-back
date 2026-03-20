import { FC } from 'react';
import styled, { css } from 'styled-components';
import { Tag } from 'antd';

export type TChipVariant = 'error' | 'info' | 'warning' | 'success' | 'recomendation' | 'yellow';
export type TChipProps = {
  variant?: TChipVariant;
  value: string;
  size?: 'small' | 'middle' | 'large';
  responsive?: boolean;
  className?: string;
};

export const Chip: FC<TChipProps> = ({ value, variant, size, responsive, className }) => {
  return (
    <StyledTag variant={variant} size={size} $responsive={responsive} className={className}>
      {value}
    </StyledTag>
  );
};

const variantStyles: { [key in NonNullable<TChipProps['variant']>]: ReturnType<typeof css> } = {
  error: css`
    background-color: var(--clr-error-weak);
    color: var(--clr-ink-error);
  `,
  info: css`
    background-color: var(--clr-accent-weak);
    color: var(--clr-ink-accent);
  `,
  warning: css`
    background-color: var(--clr-warning-weak);
    color: var(--clr-ink-warning);
  `,
  recomendation: css`
    background-color: var(--clr-recomendation-weak);
    color: var(--clr-ink-recomendation);
  `,
  yellow: css`
    background-color: var(--clr-yellow);
    color: var(--clr-ink-yellow);
  `,
  success: css`
    background-color: var(--clr-positive-weak);
    color: var(--clr-ink-positive);
  `
};

const sizeStyles: { [key in NonNullable<TChipProps['size']>]: ReturnType<typeof css> } = {
  small: css`
    padding: 3px 8px;
    font-size: 11px;
  `,
  middle: css`
    padding: 4px 24px;
    font-size: 12px;
  `,
  large: css`
    padding: 5px 30px;
    font-size: 14px;
  `
};

const responsiveStyles = {
  small: css`
    @media (min-width: 1440px) {
      padding: 4px 12px;
      font-size: 12px;
    }
  `,
  middle: css`
    @media (min-width: 1440px) {
      padding: 5px 28px;
      font-size: 15px;
    }
  `,
  large: css`
    @media (min-width: 1440px) {
      padding: 6px 35px;
      font-size: 16px;
    }
  `
};

const StyledTag = styled(Tag)<{ variant?: TChipProps['variant']; size?: TChipProps['size']; $responsive?: boolean }>`
  && {
    border-radius: 0.9rem;
    border: none;
    font-weight: 600;
    width: 100%;
    text-align: center;

    ${({ variant }) => variant && variantStyles[variant]};
    ${({ size }) => size && sizeStyles[size]};
    ${({ size, $responsive }) => $responsive && size && responsiveStyles[size]};
  }
`;
