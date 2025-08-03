const ProjectCard = ({ title, description, link }) => (
  <div className="bg-black border border-purple-700 rounded-xl p-6 shadow-lg hover:shadow-purple-600 transition text-white">
    <h3 className="text-2xl font-bold text-purple-400 gothic-font mb-2">
      {title}
    </h3>
    <p className="text-gray-300 mb-4">{description}</p>
    <a href={link} target="_blank" className="text-purple-500 hover:underline">
      View on GitHub
    </a>
  </div>
);

export default ProjectCard;
