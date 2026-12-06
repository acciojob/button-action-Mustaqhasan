import React, { useState } from "react";
import './../styles/App.css';

const App = (props) => {
  const [status,setStatus]=useState("hide")
  const handleClick=()=>{
    setStatus(status=="hide" ? "show" : "hide")
  }
  return (
    <div className="App" id="main">
      <p className={status} id="para">
        "Hello, I've learnt to use the full-stack evaluation tool. This makes me
        so happy"
      </p>
      <button onClick={handleClick} id="click">click</button>
    </div>
  );
}

export default App
