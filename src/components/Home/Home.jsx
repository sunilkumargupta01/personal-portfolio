import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home" id="home">
      <div className="name">
        <h3>Hi, I'm</h3>
        <h1>Sunil Kumar</h1>
        <p>MERN Stack Developer</p>
        <div className="button">
          <a href="#projects"><button className="view">Projects</button></a>
          <a href="https://drive.google.com/file/d/18n5HnMWjfT8aZlr8uik76_bIDKDJmfEh/view?usp=drivesdk"><button className=" view resume">Resume</button></a>
        </div>
      </div>
      <img src="assets/portfolio.jpg" alt="" />
    </div>
  );
};

export default Home;
