import React from "react";
import Profile from "../Profile/Profile";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import "./ProjectDetails.css";
import FIS_Project_img from "../../assets/FIS_Project_img.png";
import TMS_Project_Img from "../../assets/TMS_Project_Img.png";
import difficultyImg from '../../assets/difficultyImg.png'
import Skill from "../Skills/Skill";
import Contact from "../Contact/Contact";

const ProjectDetails = () => {
  return (
    <div className="ProjectDetailPage">
      <div className="leftSideProjectDetail">
        <Profile />
      </div>
      <div className="rightSideProjectDetail">
        <div className="projectDetailRightSide">
          <div className="backToHome">
            <ArrowBackIcon className="backToHome" />
            Back To Home
          </div>
          <div className="titleProtfolio">Project</div>
          <div className="BreifInfo">
            <span>Field </span>Inspection System
          </div>
          <div className="detaiedIntro">
            A digital platform designed for Zilla Parishad officers to conduct
            real-time inspections of schools, Anganwadis, health centers, and
            substations. It simplifies monitoring through geo-tagging, photo
            uploads, and automated reporting, ensuring transparency and
            accountability.
          </div>
          <div className="projectImageDetail1">
            <img
              src={FIS_Project_img}
              alt="FIS Project Image"
              className="projectImg"
            />
            <div className="projectLink">
              <span className="projectLinkGray">Project Link:</span>{" "}
              https://settribe.com/team/tms_zpk/login.php
            </div>
            <div className="educationBlock">
              <div className="educationTitle">TECHNOLOGY</div>
              <div className="educationContentDesc">
                <span className="spanColorTitle">Project</span> Technology Used
              </div>
              <Skill />
            </div>
            <div className="questionBlock">
              <div className="titleProtfolio">DIFFICULTIES</div>
              <div className="BreifInfo">
                <span className="spanColorTitle">What </span>Difficulty Faced
                and how solved?
              </div>
              <div className="detaiedIntro">
                The project faces challenges in ensuring the accuracy of
                inspection data and managing large uploads like photos and
                geo-tagging. Training officers to adapt to the new digital
                system is another hurdle. Additionally, maintaining data
                security and privacy is a critical concern.
              </div>
              <div className="projectImageDetail1">
                <img
                  src={difficultyImg}
                  alt="difficultyImg Project Image"
                  className="projectImg"
                />
              </div>
            </div>

             <div className="questionBlock">
              <div className="titleProtfolio">LEARN</div>
              <div className="BreifInfo">
                <span className="spanColorTitle">What </span>new things you learned?
            
              </div>
              <div className="detaiedIntro">
               Learned about digital inspections with geo-tagging, photo uploads, and automated reporting. Also understood the importance of data accuracy, security, and user adoption.
              </div>
              <div className="projectImageDetail1">
                <img
                  src={difficultyImg}
                  alt="difficultyImg Project Image"
                  className="projectImg"
                />
              </div>
            </div>
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
