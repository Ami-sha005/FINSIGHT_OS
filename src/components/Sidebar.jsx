import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaChartLine,
  FaBullseye,
  FaUniversity,
  FaShieldAlt,
} from "react-icons/fa";

function Sidebar() {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 p-3 rounded-xl transition-all ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-400 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <div className="w-64 min-h-screen bg-slate-950 border-r border-slate-800 text-white p-5">

      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          FINSIGHT OS
        </h1>

        <p className="text-xs text-gray-500 mt-2">
          AI Powered Financial Operating System
        </p>
      </div>

      <nav className="flex flex-col gap-3">

        <NavLink to="/" className={linkStyle}>
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink to="/wealth-tracker" className={linkStyle}>
          <FaChartLine />
          WealthTracker
        </NavLink>

        <NavLink to="/future-map" className={linkStyle}>
          <FaBullseye />
          FutureMap
        </NavLink>

        <NavLink to="/scheme-navigator" className={linkStyle}>
          <FaUniversity />
          Scheme Navigator
        </NavLink>

        <NavLink
          to="/ai-financial-guardian"
          className={({isActive}) =>
            isActive
              ? "bg-blue-600 text-white p-3 rounded-xl flex items-center gap-3"
              : "p-3 flex items-center gap-3"
          }
        >
          <FaShieldAlt />
          AI Guardian
        </NavLink>

      </nav>
    </div>
  );
}

export default Sidebar;