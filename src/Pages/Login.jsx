import React, { useState } from "react";
import Navbar from "../Component/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";

function Login() {
  const { Login } = useAuth();
  const [Password, setPassword] = useState("");
  const [Email, setEmail] = useState("");
  const [loading, setloading] = useState(false);
  const navigate = useNavigate();

  const HandleSubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    try {
      await Login(Email, Password);
      navigate("/dashboard");
    } catch (error) {
      alert("Error Login failed!");

      console.log(error);
    } finally {
      setloading(false);
    }
  };
  return (
    <div className="">
      <Navbar />

      <div className="flex flex-col h-screen justify-center items-center">
        <form
          onSubmit={HandleSubmit}
          action=" "
          className="flex flex-col gap-4 shadow-2xl w-[500px] p-5 bg-stone-200"
        >
          <h1 className="text-4xl font-bold font-serif">Login to COCO</h1>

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
            Don't have an Account ?{" "}
            <Link to={"/register"} className="text-blue-600">
              {" "}
              Create one{" "}
            </Link>
          </span>
          <button className="bg-yellow-300 items-center p-4 hover:p-5  transition-all cursor-pointer w-[100%]">
            {" "}
            {loading ? "Loading..." : "Loging Now"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
