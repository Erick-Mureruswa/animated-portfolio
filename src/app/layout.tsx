import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Erick Mureruswa | Software Developer',
  description:
    'Full-stack developer specializing in React, Node.js, and Python. Seeking internship opportunities.',
  keywords: ['software developer', 'React', 'Next.js', 'full-stack', 'internship', 'Zimbabwe'],
  authors: [{ name: 'Erick Mureruswa', url: 'https://github.com/Erick-Mureruswa' }],
  openGraph: {
    title: 'Erick Mureruswa | Software Developer',
    description:
      'Full-stack developer specializing in React, Node.js, and Python. Seeking internship opportunities.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#030014] text-white antialiased">{children}</body>
    </html>
  );
}
