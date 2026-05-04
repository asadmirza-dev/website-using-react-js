import  { useEffect, useState} from 'react'
import { Link } from 'react-scroll'
import "./Navbar.css"
import logo from "../assets/logo.png"
import menu_icon from "../assets/menu-icon.png"

const Navbar = () => {
  
const [isMobile , setisMobile] = useState(false)
const togglemenu = ()=>{
  setisMobile(!isMobile)
}
const [isopen , setIsopen] = useState(false)
useEffect(() => {
  const handleScroll = () => {
    window.scrollY > 50 ? setIsopen(true) : setIsopen(false)
  }

  window.addEventListener('scroll', handleScroll)

  return () => {
    window.removeEventListener('scroll', handleScroll)
  }
}, [])



  return (
    <nav className= {` ${isopen ? "navbar-dark" : "nav"}`}>
      <img src={logo} alt="" className='logo' />

         <img src={menu_icon} alt="" className="menu_icon" onClick={togglemenu}/>

      <ul className={isMobile ? "nav-links active": "nav-links"}>


        <li><Link to="hero" smooth = {true} offset = {0} duration={500}>Home</Link></li>
        <li>
          <Link to="programs" smooth = {true} offset = {-300} duration={500}>Programs</Link>
        </li>
        <li>
          <Link to="about" smooth = {true} offset = {-350} duration={500}>About</Link>
        </li>
        <li>
          <Link to="campus" smooth = {true} offset = {-300} duration={500}>Campus</Link>
        </li>
        <li>
          <Link to="testimonials" smooth = {true} offset = {-400} duration={500}>Testimonials</Link>
        </li>
        <li>
         <Link to="contact" smooth = {true} offset = {-350} duration={500} className='btn'>Contact Us</Link>
        </li>

      </ul>
    </nav>
  )
}

export default Navbar
