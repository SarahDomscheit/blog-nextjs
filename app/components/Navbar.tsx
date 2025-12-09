import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold hover:text-blue-200 transition-colors"
          >
            📝 My Blog
          </Link>
          <ul className="flex gap-6">
            <li>
              <Link
                href="/"
                className="hover:text-blue-200 transition-colors font-medium"
              >
                Home
              </Link>
            </li>
            <li></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
