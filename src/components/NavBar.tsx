import { Link } from "react-router-dom";
import { FaQuran } from "react-icons/fa";

function NavBar() {
    return (
      <nav className="bg-blue-500 h-28 w-full flex justify-center items-center flex-col text-white fill-white">
        <Link to={"/"}>
            <span className="text-2xl font-bold">Quran Reciter</span>
            <FaQuran className="inline-block shadow-lg mx-3 h-12 w-12" />
        </Link>
      </nav>
    );
}
  
export default NavBar;
  