import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingHome from "./pages/Landingpage/Home/LandingHome";
import LandingAboutus from "./pages/Landingpage/Aboutus/LandingAboutus";
import LandingServices from "./pages/Landingpage/Services/LandingServices";
import LandingGateway from "./pages/Landingpage/Gateway/LandingGateway";
import LandingBlog from "./pages/Landingpage/Blog/LandingBlog";
import LandingCareer from "./pages/Landingpage/Careers/LandingCareer";
import LandingContact from "./pages/Landingpage/ContactUs/LandingContact";
import Header from "./pages/Header";
import Footer from "./pages/Footer";


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<LandingHome />} />
        <Route path="/about" element={<LandingAboutus />} />
        <Route path="/services" element={<LandingServices />} />
        <Route path="/gateway" element={<LandingGateway />} />
        <Route path="/blog" element={<LandingBlog />} />
        <Route path="/careers" element={<LandingCareer />} />
        <Route path="/contact" element={<LandingContact />} />
      </Routes>
      {/* <Footer /> */}
    </Router>
  );
}
export default App;
