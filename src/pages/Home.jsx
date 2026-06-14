import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import TechStack from "../components/TechStack/TechStack";
import Projects from "../components/Projects/Projects";
import Experience from "../components/Experience/Experience";
import Certificates from "../components/Certificates/Certificates";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import FeaturedProject from "../components/FeaturedProject/FeaturedProject";

function Home() {
  return (
    <main
      className="
      bg-[#F5F5F0]
      text-slate-900
      overflow-x-hidden
      "
    >
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <FeaturedProject />
      <Projects />
      <Experience />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}

export default Home;