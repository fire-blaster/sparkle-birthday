import "./globals.css";
export const metadata = {
  title: "A Little World for Vikasha ✨",
  description:
    "A little birthday surprise made with friendship, sparkles, and love.",
  icons: { icon: "/sparkle.svg" },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
