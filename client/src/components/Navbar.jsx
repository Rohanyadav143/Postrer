import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gray-600 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/favicon.png"
            alt="Logo"
            className="h-11 w-11 rounded-full object-cover"
          />

          <h1 className="hidden text-xl font-bold text-yellow-400 sm:block">
            Postrer
          </h1>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link
            to="/"
            className="font-medium text-white transition hover:text-yellow-400"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="font-medium text-white transition hover:text-yellow-400"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="font-medium text-white transition hover:text-yellow-400"
          >
            Contact
          </Link>

          <Link
            to="/form"
            className="rounded-lg bg-green-600 px-3 py-1 font-medium text-white transition hover:bg-green-700"
          >
            Add Post
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
