import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Five Page Website',
  description: 'Next.js + Tailwind CSS example',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 flex flex-col h-[100vh]">
        <header className="bg-black text-white p-4">
          <nav className="flex justify-center gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/figma-to-html">Figma to html</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main className="p-8 flex-1">{children}</main>

        <footer className="bg-gray-300 text-black text-center p-4 mt-8">
          &copy; 2025 Your Name
        </footer>
      </body>
    </html>
  );
}
