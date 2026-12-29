import { type ReactNode, useState } from 'react';
import { DocsTopNav } from './DocsTopNav';
import { DocsSidebar, MobileDocsDrawer } from './DocsSidebar';
import { TableOfContents } from './TableOfContents';
import { DocsSearch } from './DocsSearch';

interface DocsLayoutProps {
  children: ReactNode;
  contentKey?: string;
}

export function DocsLayout({ children, contentKey = '' }: DocsLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-base text-primary">
      <DocsTopNav
        onOpenMenu={() => setMobileMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <DocsSidebar />
      <MobileDocsDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <DocsSearch open={searchOpen} onOpenChange={setSearchOpen} />

      <main id="main-content" className="pt-14 lg:pl-64 xl:pr-64">
        <article className="max-w-3xl mx-auto px-6 py-12 lg:px-12">
          {children}
        </article>
      </main>

      <TableOfContents contentKey={contentKey} />
    </div>
  );
}
