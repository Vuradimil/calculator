import React, { useState } from "react";
import { evaluate } from "mathjs";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const calculate = () => {
    try {
      setInput(evaluate(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => setInput("");

  
  const digits = ["7","8","9","4","5","6","1","2","3","0","."];
  const operators = ["/","*","-","+"];

  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>calculator</h1>
      <div className="calculator">
        <div className="display">{input || "0"}</div>
        <div className="buttons">
          <button className="clear" onClick={clear}>C</button>
          
          {}
          <div className="digits">
            {digits.map((d) => (
              <button key={d} onClick={() => handleClick(d)}>{d}</button>
            ))}
          </div>

          {}
          <div className="operators">
            {operators.map((op) => (
              <button key={op} className="operator" onClick={() => handleClick(op)}>{op}</button>
            ))}
            <button className="equals" onClick={calculate}>=</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
