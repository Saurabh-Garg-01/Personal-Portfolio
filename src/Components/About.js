import React from 'react';
import Skills from './Skills.js';
import Tilt from 'react-parallax-tilt';
import Lottie from "lottie-react"
import Coder from '../LottieFiles/coder.json';

const About = () => {
  return (
    <>
      <div className='AboutPage'>
        <div className='AboutText'>
          <h1 className='AboutTextHeading' >Get to <b>know</b> me!</h1>
          <p>
            Hi, my name is <b>Saurabh Garg</b> and I am from New Delhi, India.
            I'm a <b>MERN stack web developer</b> and a final year college student pursuing <b>BTech in CSE</b>. <br /><br />
            I love building cool <b>Projects</b> with beautiful designs and clean interfaces.
            I focus on learning by creating, and you can explore some of my best work in the
            projects section.<br /><br />

            I’m <b>Open</b> for internships, entry-level roles, or collaborations
            where I can learn, grow, and contribute.
            Feel free to connect with me using the links in the footer.<br /><br />
          </p>
        </div>

        <div>
          <Tilt>
              <Lottie 
              className="illustration" 
              animationData={Coder} 
              loop={true} 
            />
          </Tilt>
        </div>

      </div>
      
      <h1 className='SkillsHeading'>Professional Skillset</h1>
      <div className='skills'>
        
        <Skills skill='React' />
        <Skills skill='Node' />
        <Skills skill='Express' />
        <Skills skill='MongoDb' />
        <Skills skill='Git' />
        <Skills skill='Github' />
        <Skills skill='Javascript' />
        <Skills skill='Java' />
        <Skills skill='Python' />
        <Skills skill='Postman' />
        <Skills skill='Tailwind' />
        <Skills skill='Vercel' />
        <Skills skill='Bootstrap'/>
        
      </div>
    </>
  )
}

export default About