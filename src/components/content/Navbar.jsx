import React from 'react'
import menu from "../../assets/menu.svg";

const Navbar = () => {
  const nav = ["Home", "Map", "Upcoming", "Notification"];

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden md:flex gap-6 mr-6">
        {nav.map((item) => (
          <p
            key={item}
            className="text-lg font-semibold text-yellow-200 hover:text-white transition duration-200 cursor-pointer"
          >
            {item}
          </p>
        ))}
      </div>

      {/* Mobile Hamburger Menu */}
      <img
        className="md:hidden h-8 w-8 cursor-pointer mr-4 filter invert drop-shadow-lg hover:scale-110 transition duration-200"
        src={menu}
        alt="menu"
      />
    </>
  );
};

export default Navbar;
