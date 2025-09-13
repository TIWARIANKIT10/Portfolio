import Navbar from "./Components/Navbar.jsx"
import Hero from "./Components/hero.jsx"
import About from "./Components/About.jsx"
import ServiceSection from "./Components/ServiceSection.jsx"
import MyWork from "./Components/MyWork.jsx"
import ContactSection from "./Components/Contact.jsx"

import Footer from "./Components/Footer.jsx"

export default function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <ServiceSection/>
      <MyWork/>
      <ContactSection/>
    <Footer/>

    </div>
  )
}