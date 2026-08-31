import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import BackToTop from "../../components/layout/BackToTop";

export default function MarketingLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
