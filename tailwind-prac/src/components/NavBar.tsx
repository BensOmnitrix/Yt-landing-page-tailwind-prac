import { SearchBar } from "./SearchBar";

export const NavBar = () => {
  return (
    <div className="h-15 flex justify-around items-center">
      <div className="flex justify-center items-center relative right-20 gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6 cursor-pointer"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
        <div>
          <img
            src="/yt-logo.png"
            alt="Youtube Home"
            className="h-15 cursor-pointer"
          />
        </div>
      </div>
      <SearchBar />
      <div className="flex items-center justify-around gap-3 relative left-20">
        <div className="flex rounded-3xl bg-gray-300 h-10 w-23 items-center justify-center cursor-pointer">
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          </div>
          <div className="mb-0.5">Create</div>
        </div>
        <div className="cursor-pointer rounded-full h-10 w-10 justify-center flex items-center hover:bg-gray-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
        </div>
        <div className="border-2 rounded-full hover:border-gray-700">
            <img src="/account.jpeg" alt="" className="rounded-full h-8 cursor-pointer "/>
        </div>
      </div>
    </div>
  );
};
