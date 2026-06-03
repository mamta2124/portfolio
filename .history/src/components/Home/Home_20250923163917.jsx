import React from 'react';
import "./Home.css";
import man from "../../assets/mamta.jpg";
import { Typewriter } from "react-simple-typewriter";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';

function Home() {

  useGSAP(() => {
    let tl1 = gsap.timeline();

    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0
    });

    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0
    });

    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0
    });

    gsap.from(".righthome img", {
      x: 200,
      duration: 1,
      opacity: 0
    });
  });

  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">Hello, It's me</div>
          <div className="line2">Mamta Chauhan</div>
          <div className="line3">
            <span className='small-text'>and I'm a </span>{" "}
            <span className='typewriter-text'>
              <Typewriter
                words={["FRONTEND DEVELOPER", "BACKEND DEVELOPER", "REACT DEVELOPER", "JAVA DEVELOPER"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </div>

          {/* Social Icons */}
          <div className="social-icons mt-4">
            <a
              href="https://www.linkedin.com/in/mamta-chauhan-66062b2ab/"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin"
            >
              <i className="fab fa-linkedin fa-lg"></i>
            </a>
            <a
              href="http://github.com/mamta2124"
              target="_blank"
              rel="noopener noreferrer"
              className="github"
            >
              <i className="fab fa-github fa-lg"></i>
            </a>
            <a href="mailto:mamtachauhan6386@gmail.com" className="email">
              <i className="fas fa-envelope fa-lg"></i>
            </a>
          </div>

          <button>Download CV</button>
        </div>
      </div>

      <div className="righthome">
        <img src={man} alt="Mamta Chauhan" />
      </div>
    </div>
  );
}

export default Home;