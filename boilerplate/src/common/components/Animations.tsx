import styled, { keyframes } from 'styled-components';

export const FadeIn = keyframes`
  from {
    opacity: 0;
    }
  to {
    opacity: 1;
    }
`;

export const Fade = styled.div`
  height: '100%';
  animation: ${FadeIn} 0.9s;
`;
