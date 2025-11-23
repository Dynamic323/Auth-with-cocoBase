import React, { useState } from "react";
import Navbar from "../Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import db from "../lib/util";
import { useAuth } from "../context/auth";

function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const [UserName, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [Email, setEmail] = useState("");
  const [Loadin, setLoadin] = useState(false);


  const HandleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(Email, Password, UserName);
      alert("Registration successful!");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      
    }
  };
  return (
    <div>
      <Navbar />

      <div className="flex  justify-center items-center h-screen ">
        <form
          onSubmit={HandleSubmit}
          action=" "
          className="flex flex-col gap-4 shadow-2xl w-[500px] p-5 bg-stone-200"
        >
          <h1 className="text-4xl font-bold font-serif"> Register on COCO</h1>
          <div className="flex flex-col">
            <label htmlFor="Uname">Username</label>
            <input
              type="text"
              placeholder="UserName"
              className="border p-3 "
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="Uname">Email</label>
            <input
              type="text"
              placeholder="UserName"
              className="border p-3 "
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="Uname">Password</label>
            <input
              type="password"
              placeholder="UserName"
              className="border p-3 "
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <span>
            {" "}
            ALready have an account ?{" "}
            <Link to={"/login"} className="text-blue-600">
              {" "}
              Login Now{" "}
            </Link>
          </span>
          <button className="bg-yellow-300 items-center p-4 hover:p-5  transition-all cursor-pointer w-[100%]">
            {" "}
            {loading ? "Creating New user ....." : "Register!"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
