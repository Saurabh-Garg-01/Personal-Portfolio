import React from 'react';
import {FaGithub} from "react-icons/fa";
import {CgFileDocument} from "react-icons/cg";


const  ProjectBox = ({projectPhoto, projectName}) => {
  const desc = {
    SimonSayGameDesc : "Simon Say Game is a fun memory game where players repeat a sequence of colors or sounds shown by the system. Each level adds a new step, making the pattern harder to remember and improving concentration.",
    SimonSayGameGithub : "https://github.com/Saurabh-Garg-01/simon-say-game",
    SimonSayGameWebsite : "",

    SpaceDetectionToolsDesc:"Antariksh Prahari – Space Guardian is a web-based project designed to detect and monitor space-related threats or objects using smart tools and interactive visuals.It demonstrates concepts of space surveillance, detection systems, and web technologies through an engaging and informative interface. 🚀",
    SpaceDetectionToolsGithub:"https://github.com/Saurabh-Garg-01/Space-Guardian-Detection-Tools",
    SpaceDetectionToolsWebsite:"",
    
    WigglesDesc:"An innovative pet  management web app enabling pet parents to create unique pet IDs, securely store and share vaccination records, and generate QR codes for pet profiles, enhancing safety.",
    WigglesGithub:"https://github.com/Saurabh-Garg-01/wiggles-Pet",
    WigglesWebsite:"https://wiggles-vnh9.vercel.app/",
  }

  let show ='';
  if(desc[projectName + 'Github']===""){
    show="none";
  }
    
  return (
    <div className='projectBox'> 
        <img className='projectPhoto' src={projectPhoto} alt="Project display" /> 
        <div>
            <br />
            <h3>{projectName}</h3>
            <br />
            {desc[projectName + 'Desc']}
            <br />

            <a style={{display:show}} href={desc[projectName + 'Github']} target='_blank' rel="noopener noreferrer">
              <button className='projectbtn'><FaGithub/> Github</button>
            </a>

            <a href={desc[projectName + 'Website']} target='_blank' rel="noopener noreferrer">
              <button className='projectbtn'><CgFileDocument/> Demo</button>
            </a>
        </div>
    </div>
  )
}

export default  ProjectBox