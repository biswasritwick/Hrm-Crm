import {
  FiMenu,
  FiSearch,
  FiBell,
  FiMail,
} from 'react-icons/fi';

export default function Header() {
  return (
    <header className="fixed  bg-[#1a2236] border-b border-slate-700 px-8 main_header">
      <div className="h-full flex items-center justify-between">
        {/* Left */}

        <div className="flex items-center gap-6">
          <button>
            <FiMenu
              size={24}
              className="text-slate-400"
            />
          </button>

          <h3 className="text-white text-3xl font-bold">
            Hello Thomas 👋
          </h3>
        </div>

        {/* Search */}

        <div className="hidden lg:flex items-center bg-[#202b45] rounded-full px-5 h-12 w-[320px]">
          <FiSearch className="text-slate-400" />

          <input
            placeholder="Search here..."
            className="bg-transparent outline-none text-white ml-3 flex-1"
          />
        </div>

        {/* Actions */}

        <div className="flex items-center gap-5">
          <FiMail
            size={20}
            className="text-slate-300"
          />

          <FiBell
            size={20}
            className="text-slate-300"
          />

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-violet-500" />

            <div>
              <h6 className="text-white font-medium">
                Jhon Smith
              </h6>

              <p className="text-green-500 text-xs">
                Online
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}