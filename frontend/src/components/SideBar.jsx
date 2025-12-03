import React from 'react';
import { RiHome2Line } from 'react-icons/ri';

const SideBar = () => {
  return (
    <aside className="w-64 hidden md:block">
      <div className="bg-gradient-to-l from-[#13072e] to-[#3f2182] p-4 rounded">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-white">
            <RiHome2Line />
            <p>Home</p>
          </div>
          <div className="flex items-center gap-3 text-white">
            <RiHome2Line />
            <p>Profile</p>
          </div>
          <div className="flex items-center gap-3 text-white">
            <RiHome2Line />
            <p>Settings</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
