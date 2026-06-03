import React from 'react'
import Card from '../Card/Card'
import air from "../../assets/air.png"
import food from "../../assets/food.jpg"
import zeo from "../../assets/zeo.png"
import zoom from "../../assets/zoom.png"
import com from "../../assets/com.png"
import "./Project.css"
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/all"
 gsap.registerPlugin(ScrollTrigger)

function Project() {
  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
       })
    gsap.from(".slider",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%"
      }
       })
  })
    return (
        <div id="projects">
            <h1 id="para">2+ YEARS EXPERIENCED IN PROJECTS</h1>
            <div className="slider">
                <Card title="WANDERLUST PROJECT" image={air} />
                <Card title="FOOD DELIVERY " image={food} />
                <Card  title="ZOOM PROJECT" image={zoom}/>
                 <Card title="ZERODHA PROJECT " image={zeo} />
                <Card  title="BUILT & DEPLOYED MY E-COMMERCE WEBSITE (SHOP)" image={com}/>
            </div>
        </div>
    )
}

export default Project