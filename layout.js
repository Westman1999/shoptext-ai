import './globals.css';

export const metadata = {
  title: 'ShopText AI',
  description: 'AI-texter för små e-handlare',
};

export default function RootLayout({ children }) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
