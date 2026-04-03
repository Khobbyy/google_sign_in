import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sign In - Abstract Auth",
  description: "Securely sign in with your credentials or Google account.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
