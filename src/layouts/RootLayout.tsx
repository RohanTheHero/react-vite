import { useAuth } from "@/providers/AuthProviders";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function RootLayout() {
  const { user } = useAuth();
  const location = useLocation();
  const hideHeaderRoutes = ["/login", "/signup"];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);
  return (
    <div>
      {!shouldHideHeader && (
        <header className="bg-blue-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex items-center justify-between">
              <div className="flex-shrink-0">
                <a href="#" className="text-2xl font-bold">
                  Tailwind{" "}
                </a>
              </div>

              <nav className="flex gap-8  md:flex">
                <Link to={"/"} className="hover:text-gray-300 transition-all">
                  Home
                </Link>
                <Link
                  to={"/about"}
                  className="hover:text-gray-300 transition-all"
                >
                  About
                </Link>

                <Link
                  to={"/contact"}
                  className="hover:text-gray-300 transition-all"
                >
                  Contact
                </Link>
                {!user && <Link to="/login">Login</Link>}
              </nav>

              <div className="hidden md:block">
                <a
                  href="#contact"
                  className="bg-yellow-500 hover:bg-yellow-400 text-black py-2 px-6 rounded-full text-lg transition-all"
                >
                  Get in Touch
                </a>
              </div>

              <div className="md:hidden flex items-center">
                <button
                  id="menu-button"
                  className="text-white focus:outline-none"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>

            <div id="mobile-menu" className="md:hidden mt-5 hidden space-y-4">
              <a
                href="#"
                className="block text-lg hover:text-gray-300 transition-all"
              >
                Home
              </a>
              <a
                href="#services"
                className="block text-lg hover:text-gray-300 transition-all"
              >
                Services
              </a>
              <a
                href="#about"
                className="block text-lg hover:text-gray-300 transition-all"
              >
                About Us
              </a>
              <a
                href="#contact"
                className="block text-lg hover:text-gray-300 transition-all"
              >
                Contact
              </a>
            </div>
          </div>
        </header>
      )}

      <main>
        <Outlet />
      </main>
    </div>
  );
}
