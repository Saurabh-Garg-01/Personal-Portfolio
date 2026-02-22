import React from 'react';
import ProjectBox from './ProjectBox';
import SimonSayImage from '../images/SimonSayImage.PNG';
import SpaceDetectionToolsImage from '../images/SpaceDetectionToolsImage.PNG';
import WigglesImage from '../images/WigglesImage.png';

const Projects = () => {
  return (
    <div>
      <h1 className='projectHeading'>My <b>Projects</b></h1>
      <div className='project'>
        <ProjectBox projectPhoto={SimonSayImage} projectName="SimonSayGame" />
        <ProjectBox projectPhoto={SpaceDetectionToolsImage} projectName="SpaceDetectionTools" />
        <ProjectBox projectPhoto={WigglesImage} projectName="Wiggles" />
      </div>

    </div>
  )
}

export default Projects