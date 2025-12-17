import { useState } from "react";
import "./App.css";
import Buttonmap from './buttonmap.jsx'
import Display from "./displaybar";
import Container from "./container.jsx";

function App() {
  let nums = [
    "AC",
    "%",
    "/",
    "*",
    "7",
    "8",
    "9",
    "-",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "0",
    "00",
    ".",
    "cut",
    "=",
  ];
  let [value , setvalue] = useState("")

  function sees(num) {
    if(num === "AC"){
      setvalue("");
    }
    else if(num === "=") {
      let result = eval(value);
      setvalue(result);
    }
    else if(num==="cut"){
      let cutvals = value;
      setvalue(value.slice(0,-1))
    }
    else{
  let activebtns = value + num;
  setvalue(activebtns);}

  }

  return (
  <Container>
  <Display sees = {value}></Display>
  <Buttonmap nums = {nums} sees ={sees}></Buttonmap>
  </Container>
  
  
  )

}

export default App;
