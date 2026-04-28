import './globals.css';

export const metadata = {
  title: 'FinTrack — Family Expense Manager',
  description: 'Track income and expenses for your family accounts with a combined dashboard.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
