import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";

function Dashboard() {
  const { Logout } = useAuth();

  const navigate = useNavigate();
  return (
    <div>
      <nav className="flex justify-around py-5 bg-amber-500/30">
        <Link to="/dashboard"> COCO</Link>
        <ul className="flex justify-around gap-10">
          <li>Post</li>
          <li>All feeds</li>
          <li> All comments</li>
        </ul>

        <button
          onClick={() => {
            if (confirm("Are you sure you want to logout?")) {
              Logout();
              navigate("/login");
            }
          }}
        >
          {" "}
          Logout!{" "}
        </button>
      </nav>
      <div className="h-screen flex justify-center items-center">
        <h1 className="text-orange-400 text-5xl font-bold">
          Welcome to the dashboard
        </h1>
      </div>
    </div>
  );
}

export default Dashboard;
