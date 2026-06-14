import { useState } from 'react';
import type { ReactNode } from 'react';
import { GlobalNav } from './GlobalNav';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageContainer } from '../styles/shared';
import { Main, Shell } from './PageLayout.styles';

interface PageLayoutProps {
  title: string;
  headerBackground: string;
  children: ReactNode;
}

/** Standard page chrome: nav on the left, header banner, content, footer. */
export function PageLayout({ title, headerBackground, children }: PageLayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <Shell>
      <GlobalNav mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <Main>
        <Header
          title={title}
          background={headerBackground}
          onMenuToggle={() => setMobileNavOpen(true)}
        />
        <PageContainer>{children}</PageContainer>
        <Footer />
      </Main>
    </Shell>
  );
}
