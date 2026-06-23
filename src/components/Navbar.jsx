import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <div className="h-20 bg-slate-950 border-b border-slate-800 flex justify-between items-center px-8">

      <div>
        <h2 className="text-white text-xl font-bold">
          Financial Command Center
        </h2>

        <p className="text-gray-400 text-sm">
          Monitor • Protect • Grow
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="
bg-green-500/20
border
border-green-500/30
rounded-xl
px-3
py-2
text-green-400
">
  Financial Status: Healthy
</div>

        <FaBell
          size={20}
          className="text-gray-300"
        />

        <FaUserCircle
          size={30}
          className="text-gray-300"
        />

      </div>
    </div>
  );
}

export default Navbar;