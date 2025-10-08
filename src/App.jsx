// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import LeftSideHome from "./components/LeftSideHome";
import MiddleSideHome from "./components/middleSideHome";
import RightSideHome from "./components/RightSideHome";

function App() {
  return (
    <div className="app">
      <div className="leftSideHome">
        <LeftSideHome />
      </div>

      <div className="middleSideHome">
        <MiddleSideHome />
      </div>
      <div className="rightSideHome">
        <RightSideHome />
      </div>
    </div>
  );
}

export default App;
