import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav className=" w-full flex justify-around items-center bg-orange-400 py-4 ">
        <Link to={"/"}>COCO</Link>
        <ul className="flex justify-between gap-36">
          <Link to={"/login"} className=" cursor-pointer hover:bg-amber-700">
            Login
          </Link>
          <Link to={"/register"} className=" cursor-pointer hover:bg-amber-700">
            Register
          </Link>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
