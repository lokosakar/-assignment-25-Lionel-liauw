import "./globals.css";

/** metadata tetap boleh di server component */
export const metadata = {
  title: "Student Management",
  description: "Assignment 25 - CRUD with Next.js + Ant Design",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", background: "#fafafa" }}>
        <header style={{
          background: "#001529",
          color: "#fff",
          padding: "16px 24px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
        }}>
          <h1 style={{ margin: 0, fontSize: 18 }}>🎓 Student Management</h1>
        </header>

        <main style={{ padding: "20px 50px" }}>
          {children}
        </main>

        <footer style={{
          textAlign: "center",
          padding: "12px 0",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          background: "#fff"
        }}>
          © {new Date().getFullYear()} Lionel - Assignment 25
        </footer>
      </body>
    </html>
  );
}
