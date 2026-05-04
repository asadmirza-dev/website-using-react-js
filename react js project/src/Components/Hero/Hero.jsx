import React from 'react'
import { Link } from 'react-scroll'
import "./Hero.css"
import darkArrow from "../../assets/dark-arrow.png"

const Hero = () => {
  return (
    <div className = "hero"> 
    <div className="hero-text">
      <h1>Learn without limits</h1>
      <p>Start, switch, or advance your career with more than 5,000 courses, <br /> Professional certificates, and degrees from world-class universities and companies.</p>
      <Link to ="contact" smooth ={true} offset = {-320} duration={500}><button className='btn'>Get started <img src={darkArrow} className = "arrow" alt="" /></button></Link>
    </div>
    </div>
  )
}

export default Hero
