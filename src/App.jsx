import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Numbers from "./components/Numbers";
import Process from "./components/Process";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Team from "./components/Team";
import ScrollToTop from "./components/ScrollToTop";
import AnnouncementBar from "./components/AnnouncementBar";

export default function App() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Numbers />
        <Process />
        <Portfolio />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
