import Header from "../header/Header";
import Tasks from "../tasks/Tasks";
import './app.scss';
import { useState } from "react";

const App = () =>{
  return(
    <div className="container">
      <Header/>
      <Tasks/>
    </div>
  )
}

export default App