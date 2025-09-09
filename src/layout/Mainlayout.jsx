import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AppRoutes from "../Routes/AppRoutes";

function Mainlayout() {
  return (
    <>
      <Navbar />
      <AppRoutes />
      <Footer />
    </>
  );
}

export default Mainlayout;
