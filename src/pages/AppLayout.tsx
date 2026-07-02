import { Outlet } from "react-router-dom";
import Banner from "../components/banner";
import Navbar from "../components/Navbar";
import Footer from "../components/home/Footer";
import CartSidebar from "../components/home/CartSidebar";

const AppLayout = () => {
  console.log("AppLayout rendered");
  return (
    <>
      <Banner />
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <CartSidebar />
    </>
  );
};

export default AppLayout;
