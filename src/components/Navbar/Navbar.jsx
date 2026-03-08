import { Menu, PanelTopClose, PanelTopOpen } from "lucide-react";
import React, { useState } from "react";
const navItems = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Pricing", path: "/pricing" },
  { id: 4, name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = navItems.map((route) => (
    <li
      key={route.id}
      className="lg:mr-6 px-4 cursor-pointer hover:text-blue-400 transition-colors text-white"
    >
      <a href={route.path} className="text-sm font-medium">
        {route.name}
      </a>
    </li>
  ));

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/10 backdrop-blur-md">
      <div className="flex justify-between mx-10 items-center py-4">
        <span
          onClick={() => setOpen(!open)}
          className="flex gap-3 items-center cursor-pointer group"
        >
          {open ? (
            <PanelTopClose className="md:hidden text-black/40" size={24} />
          ) : (
            <PanelTopOpen className="md:hidden text-black/40" size={24} />
          )}
          <h1 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Hyper
          </h1>
        </span>

        <ul
          className={`md:hidden absolute top-16 left-10 right-10 backdrop-blur-xl bg-black/80 border border-white/20 rounded-2xl p-6 duration-500 flex flex-col gap-4 ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
        >
          {links}
        </ul>

        <ul className="hidden md:flex gap-2 backdrop-blur-xl bg-black/30 border border-white/20 rounded-full px-8 py-3">
          {links}
        </ul>
        <button className="hidden md:block px-6 py-2 bg-linear-to-r from-blue-500 to-purple-600 rounded-full font-medium text-white hover:opacity-90 transition-opacity">
          Sign In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
