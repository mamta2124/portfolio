import React from 'react'
import "./About.css"
import  Card from "../Card/Card"
import mern from "../../assets/me.jpg"
import fron from "../../assets/fron.jpg"
import dsa from "../../assets/dsa.jpg"
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/all"


function About() {
  gsap.registerPlugin(ScrollTrigger)
  useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".circle",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
       })

      gsap.from(".line",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".line",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }   
  })
    gsap.from(".aboutdetails h1",{
      x:-100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails h1",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
  })
   gsap.from(".aboutdetails ul",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".aboutdetails ul",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
  })
   gsap.from(".rightabout ",{
      x:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".rightabout",
        scroll:"body",
        scrub:2,
        start:"top 60%",
        end:"top 30%"
      }
  })
   })


  return (
    <div id="about">
      <div className="letfabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>NAME</span> : MAMTA CHAUHAN
              </li>
              <li>
                <span>GENDER</span> : FEMALE
              </li>
              <li>
                <span>LANGUAGE KNOWN</span> : HINDI , ENGLISH
              </li>
            </ul>
          </div>
           <div className="education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>DEGREE</span> : B.TECH
              </li>
              <li>
                <span>BRANCH</span> : COMPUTER SCIENCE & ENGINEERING
              </li>
              <li>
                <span>SGPA</span> : 9.05
              </li>
              <li>
                <span>BATCH</span> : 2022-2026
              </li>
            </ul>
          </div>
           <div className="skills">
            <h1>Skills</h1>
            <ul>
               <li>
             <span>PROGRAMMING LANGUAGE</span> : C , JAVASCRIPT , JAVA 
              </li>            
               <li>
             <span>FRONTEND DEVELOPER</span> : HTML ,
             CSS , JAVASCRIPT , REACT , EJS , GSAP 
             <br />
             Bootstrap , Tailwindcss , 
              </li>
               <li>
             <span>BACKEND DEVELOPER</span> : Node JS ,
             Express JS , MongoDB , MySQL , RestAPI
              </li>
            </ul>
          </div>
          <div className="version">
            <h1>Version Control</h1>
            <ul>
              <li>VS Code , Git , Git CLI , GitHub , Docker</li>
            </ul>
          </div>
        </div>

      </div>
      <div className="rightabout">
        <Card title="BACKEND DEVELOPER" image={mern}/>
        <Card title="FRONTEND DEVELOPER" image={fron} />
        <Card title="VERSION CONTROL" image={dsa} />

      </div>

    </div>
  )
}

export default About