import { Link, NavLink } from 'react-router-dom';

function Header() {
  const linkStyles = "py-2 px-3 rounded-lg text-base font-medium transition-colors duration-200";
  const activeLinkStyles = "bg-gray-100 text-blue-600"; // Active state
  const idleLinkStyles = "text-gray-700 hover:bg-gray-100 hover:text-gray-900"; // Idle/hover state
  

  return (
    <nav className="bg-white shadow-md w-full">
      <div className="container mx-auto flex flex-col lg:flex-row justify-between items-center px-6 py-3">
        
        <Link className="text-xl font-bold text-gray-900" to="/">
          PlanPal
        </Link>

        <div className="flex flex-col lg:flex-row items-center gap-2 lg:gap-4 mt-4 lg:mt-0">
          
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkStyles} ${isActive ? activeLinkStyles : idleLinkStyles}`
            }
            end 
          >
            Home
          </NavLink>
          
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${linkStyles} ${isActive ? activeLinkStyles : idleLinkStyles}`
            }
          >
            Dashboard
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;