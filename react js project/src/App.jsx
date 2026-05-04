import React from 'react'
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero/Hero"
import Programs from "./Components/Programs/Programs"
import Title from "./Components/Title/Title"
import About from "./Components/About/About"
import Campus from "./Components/Campus/Campus"
import Testimonial from "./Components/Testimonial/Testimonial"
import Contact from "./Components/Contact/Contact"
import Footer from "./Components/Footer/Footer"

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
      <Title subTitle = 'Our program' title = 'What we Offer'/>
      <Programs/>
      <About/>
      <Title subTitle = 'Gallery' title = 'Campuses pics'/>
      <Campus/>
      <Title subTitle = 'Testimonials' title = 'What our students says'/>
      <Testimonial/>
       <Title subTitle = 'Contact Us' title = 'Get In Touch'/>
       <Contact/>
        <Footer/>


      </div>

    </div>
  )
}

export default App
