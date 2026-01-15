import Bar from "../assets/Bar.svg";
import Yt from "../assets/Yt.svg";
import Bell from "../assets/Bell.svg";
import Search from "../assets/Search.svg";
import Mic from "../assets/Mic.svg";
import Plus from "../assets/Plus.svg";

function Header({ searchTerm, setSearchTerm }) {
  return (
    <header className="h-16 flex items-center px-4 sticky top-0 z-50 bg-gray-200 backdrop-blur-sm">
      {/* Left */}
      <div className="flex items-center gap-4 w-1/4">
        <img className="h-6 cursor-pointer" src={Bar} alt="menu" />
        <img className="h-6 cursor-pointer" src={Yt} alt="youtube logo" />
      </div>

      {/* Center - Search */}
      <div className="flex items-center justify-center gap-4 w-2/4">
        <div className="flex w-full max-w-xl">
          <input
            className="border border-gray-400 rounded-l-full py-2 px-4 w-full focus:outline-none focus:border-blue-500 text-gray-900"
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-gray-200 border border-l-0 border-gray-400 rounded-r-full px-5 hover:bg-gray-300">
            <img className="h-5" src={Search} alt="search" />
          </button>
        </div>
        <div className="bg-gray-200 p-2 rounded-full hover:bg-gray-300 cursor-pointer">
          <img className="h-5" src={Mic} alt="mic" />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center justify-end gap-5 w-1/4">
        <div className="flex items-center gap-1 cursor-pointer hover:bg-gray-300 px-3 py-2 rounded-full text-black">
          <img className="h-6" src={Plus} alt="create" />
          <span className="text-sm font-medium">Create</span>
        </div>
        <img className="h-6 cursor-pointer" src={Bell} alt="notifications" />
        <div className="h-8 w-8 rounded-full overflow-hidden">
          <img
            // src={Picture1} // add profile image here
            alt="profile"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
