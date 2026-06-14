import { FooterBar } from './Footer.styles';

export function Footer() {
  return (
    <FooterBar>
      © {new Date().getFullYear()} Jonny Deehan. Personal project — all rights reserved. 🍳
    </FooterBar>
  );
}
