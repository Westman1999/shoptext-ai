import './globals.css';

export const metadata = {
  title: 'ShopText AI',
  description: 'AI-verktyg för produkttexter och SEO för e-handlare.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
