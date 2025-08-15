import { useState } from "react";
import "./App.css";

export default function App() {
  // Declare state variable "count" and updater function "setCount"
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if(count===0){
      setCount(0);
      alert('Counter is already Zero');
    }
      else{
        setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
    alert('Counter Set to Zero');
  };

  return (
    <div>
    <div className="Counter">
      <div className="head">
        <h1>Counter App</h1>
        <h1>{count}</h1>
      </div>
      <div className="methods">
        <div className="child">
          <button onClick={increment}>Increment</button>
        </div>
        <div className="child">
          <button onClick={decrement}>Decrement</button>
        </div>
        <div className="child">
          <button onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
    </div>
  );
}
