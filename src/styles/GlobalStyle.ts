import { createGlobalStyle } from 'styled-components';
import { device } from './theme';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    margin: 0;
    padding: 0;
    min-height: 100vh;
  }

  body {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-size: 16px;

    ${device.mobile} {
      font-size: 14px;
    }
  }

  h1, h2, h3, h4 {
    margin: 0;
  }

  button {
    font-family: inherit;
  }
`;
