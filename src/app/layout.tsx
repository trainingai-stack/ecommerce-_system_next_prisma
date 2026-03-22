import type { Metadata } from 'next';

// Apply localStorage polyfix before anything else
import '@/lib/localStorage-polyfill';

import { Roboto, Actor } from 'next/font/google';
import '@/styles/index.css';
import { Toaster } from 'sonner';

const roboto = Roboto({
  variable: '--ff-primary',
  subsets: ['latin']
});

const actor = Actor({
  weight: ['400'],
  variable: '--ff-brand',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'digiKIT',
  description: 'An e-commerce app'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${actor.variable}`}>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
