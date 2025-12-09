import './globals.css';

export const metadata = {
  title: 'Keeply',
  description: 'Your personal space for saved links and memories.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
