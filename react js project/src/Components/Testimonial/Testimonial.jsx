import React , { useRef } from 'react'
import './Testimonial.css'
import back_btn from '../../assets/back-icon.png'
import next_btn from '../../assets/next-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonial = () => {
     const slider = useRef()
    const currentslide = useRef(0)

const slideforward = () => {
  if (currentslide.current > -50) {
    currentslide.current -= 50
    slider.current.style.transform = `translateX(${currentslide.current}%)`
  }
  
}

const slidebackward = () => {
  if (currentslide.current < 0) {
    currentslide.current += 50
    slider.current.style.transform = `translateX(${currentslide.current}%)`
  }
}
  return (
    <div className='testimonial' id = "testimonials">
        <img src={back_btn} alt="" className = 'back-btn' onClick ={
            slidebackward
        }
        />
        <img src={next_btn} alt="" className = 'next-btn' onClick ={
            slideforward
        } />
        <div className="testimonial-card">
            <ul ref = {slider}>
                <li>
                    <div className="slide">
                        <div className="user-info"> 
                        <img src={user_1} alt="" />
                            <div className="user-text">
                                <h3>John Doe</h3>
                            <span>Software Engineer-</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores perferendis ipsa, nostrum ad, quae facere assumenda amet beatae, illum unde maxime non officia. Doloremque quaerat culpa, quis ducimus beatae enim.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                        <img src={user_2} alt="" />
                            <div className="user-text">
                                <h3>John Doe</h3>
                                <span>Software Engineer-</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores perferendis ipsa, nostrum ad, quae facere assumenda amet beatae, illum unde maxime non officia. Doloremque quaerat culpa, quis ducimus beatae enim.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                        <img src={user_3} alt="" />
                           <div className="user-text">
                             <h3>John Doe</h3>
                            <span>Software Engineer-</span>
                           </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores perferendis ipsa, nostrum ad, quae facere assumenda amet beatae, illum unde maxime non officia. Doloremque quaerat culpa, quis ducimus beatae enim.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                        <img src={user_4} alt="" />
                            <div className="user-text">
                                <h3>John Doe</h3>
                                <span>Software Engineer-</span>
                            </div>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores perferendis ipsa, nostrum ad, quae facere assumenda amet beatae, illum unde maxime non officia. Doloremque quaerat culpa, quis ducimus beatae enim.</p>
                    </div>
                </li>
            </ul>
            </div>
    </div>
  )
}

export default Testimonial
