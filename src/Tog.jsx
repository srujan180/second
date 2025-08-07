import React, { useState } from "react";
import "./index.css";

function Tog() {
  const [click, setClick] = useState(false)
  // Example function for handling click events
  const handleClickDark = () => {
     setClick(true);
  };
   const handleClick = () => {
     setClick(false);
  };
  return (
  <div className= {`p-10 min-h-screen text-center transition-colors duration-300 ${click ? "bg-white text-white": "bg-black text-white"}`}>
      
      <button onClick={handleClickDark}className= "bg-amber-400 hover:bg-red-700 hover:cursor-pointer bg-origin-padding">Light mode</button>
      <button onClick={handleClick}className="bg-amber-400 hover:bg-red-700 hover:cursor-pointer">Dark mode</button>
    </div>
  );
}

export default Tog;