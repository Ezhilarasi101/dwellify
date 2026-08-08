import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

const SellerLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="min-h-[calc(100vh-80px)]">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default SellerLayout;