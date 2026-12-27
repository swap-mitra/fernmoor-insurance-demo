import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Insurance portal demo',
  description: 'A mock insurance portal with a chat that looks up claims.',
};

// Applies the saved theme before the body renders, so a reload never flashes the other one. Blocked storage throws,
// and the page then follows the system.
const APPLY_SAVED_THEME = `try {
  const theme = localStorage.getItem('theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.aicTheme = theme;
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-aic-theme="auto" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_THEME }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
