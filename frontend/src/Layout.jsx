import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";


export default function Layout() {


  const location = useLocation();


  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/products" ||
    location.pathname === "/quote" ||
    location.pathname === "/auth";



  return (

    <>


      {!hideNavbar && <Navbar />}


      <AppRoutes />


      {!hideNavbar && <Footer />}


    </>

  );

}