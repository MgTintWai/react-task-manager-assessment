import { NavLink } from "react-router-dom"

export default function Navbar() {
  const baseLink = "px-3 py-2 rounded-md text-sm font-medium transition";

  const activeLink = "bg-blue-600 text-white";

  const inactiveLink = "text-gray-700 hover:bg-gray-200";

  return (
    <nav className="bg-white shadow">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          {/* <span className="">React Assessment</span> */}
          <NavLink to="/" className="text-lg font-bold text-blue-600">React Assessment</NavLink>

          <div className="flex gap-2">
            <NavLink
              to="/tasks"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive ? activeLink : inactiveLink
                }`
              }
            >
              Tasks
            </NavLink>

            <NavLink
              to="/posts"
              className={({ isActive }) =>
                `${baseLink} ${
                  isActive ? activeLink : inactiveLink
                }`
              }
            >
              Posts
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}