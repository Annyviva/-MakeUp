import { useState } from "react";
import { navItems } from "../Constants";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileDrawer, setMobileDrawer] = useState(false);

  function toggleNavbar() {
    setMobileDrawer(!mobileDrawer);
  }

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg  ">
      <div className="container px-4 mx-auto relative ">
        <div className="flex justify-between items-center ">
          <div className="flex items-center flex-shrink-0">
            <h1 className="mr-2 text-4xl tracking-tight text-[#8b7d60]">
              SKENEE
            </h1>
          </div>
          <ul className="hidden lg:flex ml-auto justify-center space-x-12 ">
            {navItems.map((items, index) => (
              <li key={index}>
                <a href={items.href}>{items.label}</a>
              </li>
            ))}
          </ul>
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawer ? <X /> : <Menu className=" text-[#8b7d60]" />}
            </button>
          </div>
        </div>
      </div>
      {mobileDrawer && (
        <div className="fixed right-0 z-20 bg-[#c2baa5] w-full flex flex-col justify-center lg:hidden">
          <ul className="flex flex-col items-center space-y-6">
            {navItems.map((items, index) => (
              <li key={index} className="justify-center items-center">
                <a
                  href={items.href}
                  className="text-2xl font-serif text-[#33312f]"
                >
                  {items.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
