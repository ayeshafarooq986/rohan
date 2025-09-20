import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Website",
  description: "Next.js 15 App Example",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header style={{ background: "#2563eb", color: "white", padding: "1rem" }}>
          <h1>My Website</h1>
          <nav>
            <a href="/" style={{ marginRight: "15px" }}>Home</a>
            <a href="/about" style={{ marginRight: "15px" }}>About</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>

        <main style={{ minHeight: "70vh", padding: "20px" }}>{children}</main>

        <footer style={{ background: "#2563eb", color: "white", padding: "1rem", textAlign: "center" }}>
          © {new Date().getFullYear()} My Website. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
