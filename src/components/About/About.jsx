import React from "react";
import "./About.css";
const About = () => {
  return (
    <div className="about" id="about">
      <p className="p">About Me</p>

      <div className="about-section">
        <img
          src="assets/portfolio.jpg"
          alt=""
        />
        <p>
          Hi, I’m Sunil Kumar Gupta, a passionate Computer Science Engineering
          student with a strong focus on MERN stack development and growing
          expertise in AI integration. I’ve built projects like an e-commerce
          platform and a job portal, showcasing my ability to create full-stack,
          responsive, and user-friendly applications. Alongside development, I
          actively improve my English communication and share knowledge through
          teaching HTML & CSS tutorials on YouTube. I believe in continuous
          learning, solving real-world problems through technology, and I’m
          always excited to take on challenging projects that help me grow as a
          developer.
        </p>
      </div>
    </div>
  );
};

export default About;
