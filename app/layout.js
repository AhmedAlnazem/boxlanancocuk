import './globals.css';

export const metadata = {
  title: 'QR Kodlu Anı Rotası | Ücretsiz Kurulum Rehberi',
  description:
    'Google Forms, Google Drive ve QR kodlarla bugün içinde hazırlanabilecek anı/bulmaca rotası rehberi.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
