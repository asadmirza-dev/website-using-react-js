import React from 'react'
import "./Campus.css"
import gallery_1 from "../../assets/gallery-1.png"
import gallery_2 from "../../assets/gallery-2.png"
import gallery_3 from "../../assets/gallery-3.png"
import gallery_4 from "../../assets/gallery-4.png"
import arrow from "../../assets/white-arrow.png"


const Campus = () => {
  return (
    <div className='campus' id = "campus">
        <div className="gallery">
            <div className="card-img"><img src={gallery_1} alt=""  className="img"/></div>
            <div className="card-img"><img src={gallery_2} alt="" className="img"/></div>
            <div className="card-img"><img src={gallery_3} alt="" className="img"/></div>
            <div className="card-img"><img src={gallery_4} alt="" className="img"/></div>
        </div>
        <button className="btn btn-dard">
            View more <img src={arrow} alt="" />
        </button>
      
    </div>
  )
}

export default Campus
