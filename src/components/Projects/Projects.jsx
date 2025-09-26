import React from "react";
import "./Projects.css";
import ProjectsList from "../ProjectsList/ProjectsList";

const Projects = () => {
  return (
    <div className="projects" id="projects">
      <p className="p">Projects</p>
      <div className="list">
        <ProjectsList
          videoUrl="assets/foodDelivery.mp4"
          name="Food-delivery"
          about="This is food-delivery frontend website.I've built this using React and React-router.In this we can easily add items into cart and  can place order.It is alos responsive for all devices..                                 "
          liveLink="https://food-delivery-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/E-commerce-food-delivery-by-react.js"
        />
        <ProjectsList
          videoUrl="assets/realEstate.mp4"
          name="Real Estate Website"
          about="A Real Estate website using React.js where people can see the house can know about all details about that house and can also book the house using contact form. I have built it using react and react-router.."
          liveLink="https://real-estate-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/realEstate-website"
        />
        <ProjectsList
          videoUrl="assets/collegeWebsite.mp4"
          name="College Website"
          about="A college website, where people can know about that college and can contact with college by using contact form that have built in this website.I've built it using React and Tailwind."
          liveLink="https://college-website-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/project-using-react.js/tree/main/blog-website"
        />
        <ProjectsList
          videoUrl="assets/currencyConverter.mp4"
          name="Currency Converter"
          about="Currency Converter web app using React.js!
          This project allows users to convert real-time currency values with a clean and responsive UI. I integrated a public exchange converter."
          liveLink="https://currency-converter-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/currency-converter-by-react.js"
        />
      </div>
      <div className="list">
        <ProjectsList
          videoUrl="assets/calculatorReact.mp4"
          name="Calculator"
          about="Calculator App using React.js.The app performs basic arithmetic operations like addition, subtraction, multiplication, and division with a clean and responsive UI. it will work on all types of devices."
          liveLink="https://calculator-react-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01"
        />
        <ProjectsList
          videoUrl="/assets/netflixClone.mp4"
          name="Netflix Clone"
          about="Netflix Clone using only HTML & CSS!
          This is a fully responsive frontend-only project, designed to replicate the sleek UI of Netflix across all screen sizes — from mobile to desktop."
          liveLink="https://splendorous-trifle-01bd7e.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/website-clones-with-js"
        />
        <ProjectsList
          videoUrl="/assets/amazonClone.mp4"
          name="Amazon Clone"
          about=" Amazon UI Responsive Clone using HTML, CSS, and JavaScript. I focused on replicating the layout, navigation bar, product sections, and responsiveness across devices."
          liveLink="https://amazon-clones-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/website-clones-with-js/tree/main/amazonClone"
        />
        <ProjectsList
          videoUrl="/assets/youtubeClone.mp4"
          name="Youtube Clone"
          about="YouTube Frontend Responsive Clone using HTML, CSS, and JavaScript.This is just frontend design of Youtube where you can see the videos thumbnail. In this I have given a video."
          liveLink="https://youtube-clones-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/website-clones-with-js/tree/main/youtubeClone"
        />
      </div>
      <div className="list">
        <ProjectsList
          videoUrl="/assets/weatherApp.mp4"
          name="Weather App"
          about="Weather App! using HTML, CSS, and JavaScript. This weather app fetches real-time weather data using API integration and displays it in a clean, responsive UI. We can easily known about the weather condition just entering by city name.. "
          liveLink="https://weather-apps-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/project-using-javascript/tree/main/weatherApp"
        />
        <ProjectsList
          videoUrl="/assets/calculatorJs.mp4"
          name="Calculator"
          about=" Calculator using HTML, CSS, and JavaScript. The calculator performs basic arithmetic operations such as addition, subtraction, multiplication, and division, with a clean and intuitive user interface. it will work on all types of devices. "
          liveLink="https://calculator-js-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/project-using-javascript/tree/main/calculator"
        />
        <ProjectsList
          videoUrl="/assets/formValidation.mp4"
          name="Form Validation"
          about="Form Validation using HTML, CSS & JavaScript. This project focuses on validating user input in real-time to ensure clean, secure, and structured data. It will be work when all the inputs are be filled.."
          liveLink="https://form-validation-sunil.netlify.app/"
          codeLink="https://github.com/sunilkumargupta01/project-using-javascript/tree/main/validationForm"
        />
        <ProjectsList
          videoUrl="/assets/quizApp.mp4"
          name="Quiz App"
          about="Quiz App built using HTML, CSS, and JavaScript. Building this taught me the importance of structuring logic clearly and keeping the UI intuitive. I’m excited to keep pushing my JavaScript skills forward from here!"
          liveLink="https://quiz-app-sunil.netlify.app"
          codeLink="https://github.com/sunilkumargupta01/project-using-javascript/tree/main/quizApp"
        />
      </div>
    </div>
  );
};

export default Projects;
