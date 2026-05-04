import React from 'react'
import "./About.css"
import about_img from "../../assets/about.png"
import play_icon from "../../assets/play-icon.png"
import about_video from "../../assets/about.mp4"

const About = () => {
  return (
    <div className="About" id = "about">
        <div className="about-left">
            {/* <img src={about_img}alt="" className="about-img" />
            <img src={play_icon} alt="" className="play-icon" /> */}
            <video src={about_video} autoPlay loop muted width = '700' className='about-video'></video>

        </div>
        <div className="about-right">
            <h2>About Our University</h2>
            <h1>Nuturing Tomorrow and Leading Today</h1>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit, reiciendis? Eveniet inventore, repellendus amet ipsum blanditiis quia doloremque a odio aliquid, magni nemo suscipit incidunt rem tempora voluptate voluptatem qui! Totam quidem earum veniam.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis enim suscipit saepe iure quas ipsam doloremque repudiandae, in sequi ducimus, officia, provident illum. Minus molestias placeat quis id animi. Provident numquam vero hic assumenda, veritatis quam</p>
        </div>
      
    </div>
  )
}

export default About
