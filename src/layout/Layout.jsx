import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
