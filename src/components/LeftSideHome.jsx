import "./LeftSideHome.css";

import logo from "../assets/instagram.png";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import ExploreIcon from "@mui/icons-material/Explore";
import InstagramIcon from "@mui/icons-material/Instagram";
import MessageIcon from "@mui/icons-material/Message";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AddIcon from "@mui/icons-material/Add";
import GestureIcon from "@mui/icons-material/Gesture";

import profileImg from "../assets/profileImg.jpg";
import MenuIcon from "@mui/icons-material/Menu";

function LeftSideHome() {
  return (
    <div className="leftSidePart">
      <div className="logoPart">
        <img className="logoImg" src={logo} alt="Insta logo" />
      </div>
      <div className="navLinkPart">
        <div className="navLink">
          <HomeIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Home</div>
        </div>
        <div className="navLink">
          <SearchIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Search</div>
        </div>
        <div className="navLink">
          <ExploreIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Explore</div>
        </div>
        <div className="navLink">
          <InstagramIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Reels</div>
        </div>
        <div className="navLink">
          <MessageIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Messages</div>
        </div>
        <div className="navLink">
          <FavoriteIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Notifications</div>
        </div>
        <div className="navLink">
          <AddIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
          <div className="navName">Create</div>
        </div>

        <div className="navLink">
          <img className="profileImg" src={profileImg} alt="Profile Image" />
          {/* <FavoriteIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} /> */}
          <div className="navName">Profile</div>
        </div>

        <div className="belowPart">
          <div className="navLink">
            <GestureIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
            <div className="navName">Threads</div>
          </div>
          <div className="navLink">
            <MenuIcon sx={{fontSize: "30px", margin: "0 20px 0 0 "}} />
            <div className="navName">More</div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default LeftSideHome;
