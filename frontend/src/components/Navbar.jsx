import logo from "../assets/logo.png";

const links = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About Us",
    link: "/about-us",
  },
  {
    title: "All Books",
    link: "/all-books",
  },
  {
    title: "Cart",
    link: "/cart",
  },
  {
    title: "Profile",
    link: "/profile",
  },
];

const Navbar = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-[#B8E6D0] via-[#B8DDF5] to-[#F8D2B5] shadow-sm border-b border-white/50">
      <div className="max-w-7xl mx-auto h-20 px-6 lg:px-10 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="BookHaven Logo"
            className="w-12 h-12 object-contain"
          />

          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wide text-[#1F3A2E]">
            BOOK<span className="text-[#C49A45]">HAVEN</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wider text-[#34483C]">

          {links.map((item, index) => (
            <a
              key={index}
              href={item.link}
              className="relative py-2 group hover:text-[#C49A45] transition-colors duration-300"
            >
              {item.title}

              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#C49A45] rounded-full transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-3">

          <a
            href="/login"
            className="hidden sm:block px-6 py-2.5 text-sm font-semibold text-[#1F3A2E] bg-[#F8F7F2] border border-[#D5DED5] rounded-full hover:bg-gradient-to-r hover:from-[#B8E6D0] hover:via-[#B8DDF5] hover:to-[#F8D2B5] hover:shadow-md hover:scale-105 transition-all duration-500"
          >
            LOGIN
          </a>

          <a
            href="/signup"
            className="px-6 py-2.5 text-sm font-semibold text-[#1F3A2E] bg-[#F8F7F2] border border-[#D5DED5] rounded-full hover:bg-gradient-to-r hover:from-[#B8E6D0] hover:via-[#B8DDF5] hover:to-[#F8D2B5] hover:shadow-md hover:scale-105 transition-all duration-500"
          >
            SIGN UP
          </a>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;