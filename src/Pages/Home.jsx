import React from "react";
import Navbar from "../Component/Navbar";

function Home() {
  return (
    <div>
        <Navbar/>
      <div className="h-screen  flex-col flex justify-center items-center">
        <h1>Welcome to our website </h1>

        <h1 className="text-orange-400 text-5xl font-bold">
          Authentication with cocoBase
        </h1>
      </div>
    </div>
  );
}

export default Home;
