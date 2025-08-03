import React, { useState } from "react";
import ProjectCard from "./ProjectCard";

const ProjectGallery = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "Harley Week 1 Project",
      description: "A basic site",
      link: "https://github.com/youruser/js-quiz-app",
    },
    {
      id: 2,
      title: "Weather Dashboard",
      description: "Fetches real-time weather using OpenWeather API.",
      link: "https://github.com/youruser/weather-dashboard",
    },
    {
      id: 3,
      title: "Tech Blog",
      description: "Full-stack CMS-style blog built with Handlebars and MySQL.",
      link: "https://github.com/youruser/tech-blog",
    },
    {
      id: 4,
      title: "Note Taker",
      description: "Express.js app for taking and saving notes.",
      link: "https://github.com/youruser/note-taker",
    },
    {
      id: 5,
      title: "E-Commerce Backend",
      description: "RESTful API for e-commerce using Sequelize.",
      link: "https://github.com/youruser/e-commerce-backend",
    },
    {
      id: 6,
      title: "Work Day Scheduler",
      description: "A simple daily planner with jQuery.",
      link: "https://github.com/youruser/work-day-scheduler",
    },
  ]);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  );
};

export default ProjectGallery;
