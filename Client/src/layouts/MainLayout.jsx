// src/layouts/MainLayout.jsx
import { Outlet } from "react-router";
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";
import { Toaster } from "react-hot-toast";

const MainLayout = () => {
  return (
    <div>
      
      <Navbar />

      <div className="min-h-screen">
        <Outlet />
      </div>

          <Footer></Footer>
          <Toaster></Toaster>
    </div>
  );
};

export default MainLayout;
