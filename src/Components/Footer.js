import React from 'react';
import {FaGithub, FaLinkedin} from "react-icons/fa";
import {GrMail} from "react-icons/gr";

const Footer = () => {
  return (
    <footer>
      <h4>Developed by Saurabh Garg</h4>
      <h4>Copyright &copy; 2025 SG</h4>
      <div className='footerLinks'>
        <a href="https://github.com/Saurabh-Garg-01" rel="noopener noreferrer" target='_blank' ><FaGithub/></a>
        <a href="https://www.linkedin.com/in/saurabh-garg-b521a52b4/" rel="noopener noreferrer" target='_blank'><FaLinkedin/></a>
        <a href='mailTo: Saurabhraj1104@gmail.com' rel="noopener noreferrer" target='_blank'><GrMail/></a>
       
      </div>
    </footer>
  )
}

export default Footer