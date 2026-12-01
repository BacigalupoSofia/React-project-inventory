export default function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <main className="auth-container">{children}</main>
    </div>
  );
}
