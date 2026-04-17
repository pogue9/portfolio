import "./globals.css";

export const metadata = {
  title: "Ayoub Ouenniche | Portfolio",
  description:
    "Portfolio of Ayoub Ouenniche, computer science student building games and web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
