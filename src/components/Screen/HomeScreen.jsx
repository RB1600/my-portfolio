import React from "react";
import "./HomeScreen.css";
import Profile from '../../components/Profile/Profile'
import FIS_Project_img from "../../assets/FIS_Project_img.png";
import TMS_Project_Img from "../../assets/TMS_Project_Img.png";

import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import Contact from "../Contact/Contact";
import { Link } from "react-router-dom";
import Skill from "../Skills/Skill";

function HomeScreen() {
  return (
    <div className="HomeScreen">
      <div className="homeLeftSide">
       <Profile/>
      </div>

      <div className="homeRightSide">
        <div className="homeIntro">
          <div className="titleProtfolio">PORTFOLIO</div>
          <div className="BreifInfo">
            <span>Hello</span>, I'm Rohit Bansode Frontend Developer.
          </div>
          <div className="detaiedIntro">
            Skilled in React, HTML, CSS, and JavaScript, I focus on crafting
            seamless user experiences with a keen eye for design and
            performance. An effective remote collaborator, I am eager to grow in
            the field and build impactful digital solutions. Looking forward to
            an exciting career as a Front-End Web Developer.
          </div>

          <div className="homeIntroIconesDetail">
            <div className="homeIconDetailBlock">
              <LocationOnIcon
                className="locationIcon"
                sx={{ fontSize: "40px" }}
              />
              <div className="locationBlockContent">Pune, Maharashtra</div>
            </div>
            <div className="homeIconDetailBlock">
              <PhoneIphoneIcon
                className="locationIcon"
                sx={{ fontSize: "40px" }}
              />
              <div className="locationBlockContent">+91 8459651600</div>
            </div>
            <div className="homeIconDetailBlock">
              <EmailIcon className="locationIcon" sx={{ fontSize: "40px" }} />
              <div className="locationBlockContent">
                rohitbansode.tech@gmail.com
              </div>
            </div>
          </div>

          <div className="homeCountBlock">
            <div className="blockDivHome">
              <div className="numberHomePage">0.3+</div>
              <div className="experienceDetail">Years of Experience</div>
            </div>
            <div className="blockDivHome">
              <div className="numberHomePage">1+</div>
              <div className="experienceDetail">Completed Projects</div>
            </div>
            <div className="blockDivHome">
              <div className="numberHomePage">3.5/5</div>
              <div className="experienceDetail">Rating at leetcode</div>
            </div>
          </div>

          <div className="educationBlock">
            <div className="educationTitle">CAREER</div>
            <div className="educationContentDesc">
              <span>Education</span> & Experience
            </div>
          </div>

          <div className="eductionDetail">
            <div className="courseMonth">July 2023 - Present</div>
            <div className="courseName">
              @Angela : Fullstack Web Development
            </div>
          </div>
          <div className="eductionDetail">
            <div className="courseMonth">2023 - 2025</div>
            <div className="courseName">Master of Computer Applications</div>
          </div>

          <div className="eductionDetail">
            <div className="courseMonth">2019 - 2022</div>
            <div className="courseName">Bachelor of Computer Applications</div>
          </div>
        </div>

        <div className="educationBlock">
          <div className="educationTitle">SKILLS</div>
          <div className="educationContentDesc">
            <span>My</span> Skills & Knowledge
          </div>
          <Skill/>
        
        </div>

        <div className="educationBlock">
          <div className="educationTitle">WORK</div>
          <div className="educationContentDesc">
            <span>Featured</span> Projects
          </div>
          <div className="imageBlock">
            <Link to={'/project/0'} className="imageOpacityDiv">
              <div className="imgBlockDiv">
                <img
                  src={FIS_Project_img}
                  alt="FIS Project Image"
                  className="projectImageHome"
                />
                <div className="projectNameHome">Field Inspection System</div>
              </div>
            </Link>
            <Link to={'project/1'} className="imageOpacityDiv">
              <div className="imgBlockDiv">
                <img
                  src={TMS_Project_Img}
                  alt="TMS Project Image"
                  className="projectImageHome"
                />
                <div className="projectNameHome">Tourism Management System</div>
              </div>
            </Link>
          </div>
        </div>

       <Contact/>
      </div>
    </div>
  );
}

export default HomeScreen;
