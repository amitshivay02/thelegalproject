import './globals.css';

export const metadata = {
  title: 'The Legal Project | Premium CLAT & Law Entrance Preparation',
  description: 'Committed to doing justice to your education. Join our Hustler Batch today – trusted by serious CLAT aspirants.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
