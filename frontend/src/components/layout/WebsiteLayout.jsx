import { Outlet } from "react-router-dom";
import Navbar from "../layout/Header";
import Footer from "../layout/Footer";

export default function WebsiteLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}