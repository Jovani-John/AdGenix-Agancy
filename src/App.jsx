import React from "react";
import Hero from "./components/Hero";
import Header from "./components/Header";
import Services from "./components/Services";
import OurStory from "./components/OurStory";
import Stats from "./components/Stats";
import WhyChooseUs from "./components/WhyChooseUs";
import CaseStudies from "./components/CaseStudies";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Header />
      <main>
        <Hero />
        <Services />
        <OurStory />
        <Stats />
        <WhyChooseUs />
        <CaseStudies />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
