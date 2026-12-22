import { Link } from "react-router-dom"; 
  const links = [
  { name: "Home", path: "/" },
  {
    name: "Courses",
    path: "/courses",
    children: [
      { name: "Offline Course", path: "/courses/offline" },
      { name: "Online Course", path: "/courses/online" },
    ],
  },
  { name: "Accreditation", path: "/accreditation" },
  { name: "Contact", path: "/contact" },
  { name: "About", path: "/about" },
  { name: "Student Login", path: "/login" },
];

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
      <h1 className="text-xl font-bold text-blue-900">
        National Academy of Technology
      </h1>
      <ul className="flex items-center gap-6">
  {links.map((link) => (
    <li key={link.path} className="relative group">
      <Link to={link.path} className="hover:text-red-600 transition">
        {link.name}
      </Link>

      {link.children && (
        <ul className="absolute top-full left-0 z-10 hidden group-hover:block bg-white shadow-md min-w-44">
          {link.children.map((child) => (
            <li key={child.path}>
              <Link
                to={child.path}
                className="block px-4 py-2 hover:text-red-600 hover:bg-gray-50 transition"
              >
                {child.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  ))}
  <li>
    <Link
      to="/contact"
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
    >
      Join now
    </Link>
  </li>
</ul>
    </nav>
  );
}

export default Navbar