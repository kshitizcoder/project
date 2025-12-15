import { Link, NavLink } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { useState } from "react";
import { MdMenu } from "react-icons/md";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className=" w-[95%]  md:w-[80%] mx-auto py-2 bg-pure mt-4 px-5 sm:px-8 shadow-lg rounded-4xl">
      <div className="w-full flex justify-between items-center">
        <Link to="/" className="flex items-center ">
          <span className=" text-xl sm:text-3xl bg-primary rounded-full text-pure w-10 h-10 flex justify-center items-center font-bold mr-1 sm:mr-4">
            W
          </span>

          <strong className=" text-xl sm:text-2xl text-gray-800">
            Word Games
          </strong>
        </Link>
        <div className=" hidden md:block">
          <div className="flex gap-10">
            <NavLink
              className={({ isActive }) =>
                ` font-medium text-xl ${
                  isActive ? "text-primary " : "text-gray-700"
                }`
              }
              to={"/"}
            >
              Home
            </NavLink>

            <NavLink
              className={({ isActive }) =>
                ` font-medium text-xl ${
                  isActive ? "text-primary " : "text-gray-700"
                }`
              }
              to={"/about"}
            >
              About
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                ` font-medium text-xl ${
                  isActive ? "text-primary " : "text-gray-700"
                }`
              }
              to={"/contact"}
            >
              Contact
            </NavLink>
          </div>
        </div>
        <button className="sm:hidden">
          <MdMenu className="text-3xl " onClick={() => setIsOpen(true)} />
        </button>

        {/* Mobile Menu  */}
        <div
          className={` ${
            isOpen ? "block" : "hidden"
          }    absolute top-0 right-0 bg-[rgba(0,0,0,.5) w-full h-full flex justify-end`}
        >
          <div className="w-1/2 flex flex-col h-full bg-primary py-5">
            <div className="flex justify-end items-center w-full ">
              <RxCross2
                className="text-4xl mr-3"
                onClick={() => setIsOpen(false)}
              />
            </div>

            <div className="flex flex-col px-5 gap-5">
              <NavLink
                className={({ isActive }) =>
                  ` font-medium text-xl ${
                    isActive ? "text-pure " : "text-gray-700"
                  }`
                }
                to={"/"}
              >
                Home
              </NavLink>

              <NavLink
                className={({ isActive }) =>
                  ` font-medium text-xl ${
                    isActive ? "text-pure " : "text-gray-700"
                  }`
                }
                to={"/about"}
              >
                About
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  ` font-medium text-xl ${
                    isActive ? "text-pure " : "text-gray-700"
                  }`
                }
                to={"/contact"}
              >
                Contact
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
