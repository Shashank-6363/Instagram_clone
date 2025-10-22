import {useEffect, useState} from "react";
import "./MiddleSideHome.css";
import Posts from "./posts/Posts";
import insta from "../assets/instagram.png";
function MiddleSideHome() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    async function InstaStoryFetch() {
      try {
        const response = await fetch("https://randomuser.me/api/?results=20");
        const data = await response.json();
        setStories(data.results);
        console.log(data);
      } catch (error) {
        console.log("Error fetching stories:", error);
      }
    }
    InstaStoryFetch();
  }, []);
  console.log(stories);
  return (
    <div className="middleSide">
      <div className="mobileTopBar">
        <div className="instalogo">
          <img className="instalogoMobile" src={insta} alt="instagram photo" />
        </div>
      </div>

      <div className="storyBlock">
        {stories.map((user, index) => (
          <div key={index} className="storyParticular">
            <div className="imageDiv">
              <img
                className="statusImg"
                src={user.picture.thumbnail}
                alt="images"
              />
            </div>
            <div className="profileName">{user.name.first}</div>
          </div>
        ))}
      </div>

      <div className="postSection">
        <Posts />
        <Posts />
        <Posts />
        <Posts />
        <Posts />
        <Posts />
        <Posts />
        <Posts />
      </div>
    </div>
  );
}
export default MiddleSideHome;
