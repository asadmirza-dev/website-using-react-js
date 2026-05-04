import React, { useState } from 'react'
import "./Contact.css"
import msg_icon from "../../assets/msg-icon.png"
import phone_icon from "../../assets/phone-icon.png"
import email_icon from "../../assets/mail-icon.png"
import location_icon from "../../assets/location-icon.png"
import white_arrow from "../../assets/white-arrow.png"

const Contact = () => {

 const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "d77924a9-ce66-4d95-a3fd-f72f194f8d9e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className='contact' id = "contact">
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="Message Icon"  className="msg-icon"/></h3>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita cum vel ratione eaque, molestias modi pariatur iste facere exercitationem voluptatibus quam odio, fugit at error!</p>
            <ul>
                <li > <img src={email_icon} alt="Email Icon" className="cont-icon"/> asadmirza960i@gmail.com </li>
                <li>  <img src={phone_icon} alt="Phone Icon" className="cont-icon"/>  +92 313 7005828</li>
                <li> <img src={location_icon} alt="Location Icon" className="cont-icon"/> 123, Street, Sargodha, Pakistan </li>
            </ul>


        </div>
        <div className="contact-col col-2">
            <form onSubmit={onSubmit}>
                <label>Your Name</label>
                <input type="text" placeholder='Enter Your Name' name = "name" required />
                <label>Your Email</label>
                <input type="email" placeholder='Enter Your Email' name = "email" required />
                <label> For phone number</label>
                <input type="tel" name="Phone Number" placeholder='Enter Your Phone Number' required />
                <label>Your Message</label>
                <textarea name="message" rows="6" placeholder='Enter Your Message' required></textarea>
                <button type="submit" className = "btn btn-dark">Submit <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>

        </div>
      
    </div>
  )
}

export default Contact
