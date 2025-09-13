import React from 'react'
import profilePhoto from "../../assets/profilePhoto.jpeg";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";

const Profile = () => {
  return (
    <div className="leftProfile">
          <img className="profileImgHome" src={profilePhoto} alt="ProfilPic" />
          <div className="socialLink">
            <InstagramIcon
              sx={{ fontSize: "40px" }}
              className="socialMediaIcon"
            />
            <LinkedInIcon
              sx={{ fontSize: "40px" }}
              className="socialMediaIcon"
            />
            <GitHubIcon sx={{ fontSize: "40px" }} className="socialMediaIcon" />
            <EmailIcon sx={{ fontSize: "40px" }} className="socialMediaIcon" />
          </div>
          <div className="hireMeButton">HIRE ME</div>
        </div>
  )
}

export default Profile