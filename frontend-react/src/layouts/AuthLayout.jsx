import Header from "../components/Header";
import Footer from "../components/Footer";

// children for login or registration

export default function AuthLayout({ children }) {
  return (
    <>
      <Header page="auth" />
      <main className="auth-layout">{children}</main>
      <Footer />
    </>
  );
}
