export const metadata = {
  title: 'Keynews360',
  description: 'Global news from trusted sources, updated continuously.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
