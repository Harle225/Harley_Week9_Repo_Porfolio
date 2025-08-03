const Header = () => {
  return (
    <header className="bg-black py-6 shadow-md border-b-4 border-purple-700">
      <h1 className="text-4xl text-purple-500 text-center font-bold tracking-widest gothic-font">
        Harley's Portfolio
      </h1>
      <nav className="mt-4 text-center space-x-6">
        <a href="/" className="text-gray-300 hover:text-purple-400">
          Home
        </a>
        <a href="/projects" className="text-gray-300 hover:text-purple-400">
          Projects
        </a>
      </nav>
    </header>
  );
};

export default Header;
