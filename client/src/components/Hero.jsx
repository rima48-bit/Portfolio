import React from 'react'
import "./style/hero.css";
import Tape from "./Tape";


const Hero = () => {
  return (
    <section className="hero">

        <div className="hero-content">
            <div className='hero-left'><h1>Riddhima Singh</h1></div>
            <div className="hero-right">
                <h3 className="cursive">Developer • Designer • Open Source Enthusiast</h3>
                <ul className="skills-list">
                    <li>React</li>
                    <li>JavaScript</li>
                    <li>HTML/CSS</li>
                    <li>Node.js</li>
                    <li>MongoDB</li>
                </ul>
            </div>
        </div>

        <Tape />
        <steps />

    </section>
  )
}

export default Hero