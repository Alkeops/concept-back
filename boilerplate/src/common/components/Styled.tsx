import { Tag } from 'antd';
import styled from 'styled-components';

export const StyledTag = styled(Tag)<{ $type?: 'success' | 'error' | 'warning' | 'info' | 'disabled' }>`
  padding: 2px 15px;
  width: 100%;
  text-align: center;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  border-color: transparent;
  ${({ $type }) => {
    const TYPES = {
      success: `
          background-color: var(--clr-positive-weak);
          color: var(--clr-positive);
        `,
      error: `
            background-color: var( --clr-error-weak);
            color: var(--clr-error);
            `,
      warning: `
            background-color: var(--clr-warning-weak);
            color: var(--clr-warning);
            `,
      info: `
            background-color: var(--clr-recomendation-weak);
            color: var(--clr-ink-recomendation);
            `,
      disabled: `
            background-color: #eeeeee;
            color: #9c9c9c;
            `,
      default: `
          background-color: var(--clr-recomendation-weak);
          color: var(--clr-ink-recomendation);
        `
    };
    return TYPES[($type as keyof typeof TYPES) || 'default'];
  }};
`;

/* CHART */

export const RelativeWrapper = styled.div`
  position: relative;
`;

export const StickyContainer = styled.div`
  position: sticky;
  top: 0;
  z-index: 4;
  background-color: white;
  width: 100%;
`;

export const CollapsibleContainer = styled.div<{
  $height: number;
  $transitionDuration: number;
}>`
  height: ${({ $height }) => $height}px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  transition: height ${({ $transitionDuration }) => $transitionDuration}ms ease;
`;

export const ChartWrapper = styled.div<{
  $height: number;
  $opacity: number;
  $transitionDuration: number;
}>`
  width: 100%;
  height: ${({ $height }) => $height}px;
  transition: opacity ${({ $transitionDuration }) => $transitionDuration}ms ease;
  opacity: ${({ $opacity }) => $opacity};
`;

export const SkeletonOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
`;

export const SkeletonBox = styled.div<{
  $height: number;
  $transitionDuration: number;
}>`
  width: calc(100% - 32px);
  height: ${({ $height }) => $height - 32}px;
  background-color: #f0f0f0;
  border-radius: 8px;
  opacity: 0.8;
  transition: height ${({ $transitionDuration }) => $transitionDuration}ms ease;
`;

/* CARD TAB STYLES */
