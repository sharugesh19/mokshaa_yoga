import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import Home from "../pages/Home";
import About from "../pages/About";
import Programs from "../pages/Programs";
import ClassTimings from "../pages/ClassTimings";
import Trainers from "../pages/Trainers";
import Testimonials from "../pages/Testimonials";
import Gallery from "../pages/Gallery";
import Contact from "../pages/Contact";
import Registration from "../pages/Registration";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/timings" element={<ClassTimings />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/registration" element={<Registration />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
