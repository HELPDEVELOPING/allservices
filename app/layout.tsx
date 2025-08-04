import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Help Growing and Developing - Launch Your Hustle in 7 Days',
  description: 'Done-for-you digital services, automations, and sales content for creators, hustlers, and entrepreneurs who want to grow fast and look pro.',
  keywords: 'AI automation, digital services, copywriting, marketing, templates, logos, business automation',
  authors: [{ name: 'Help Growing and Developing' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.className} antialiased`}>{children}</body>
    </html>
  );
}