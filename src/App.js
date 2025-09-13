// src/App.js
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addNumber,
  subtractNumber,
  multiplyNumber,
  divideNumber,
  clearList,
} from "./redux/actions";

function App() {
  const [input, setInput] = useState();
  const list = useSelector((state) => state.list);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux Calculator</h1>
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(Number(e.target.value))}
      />
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => dispatch(addNumber(input))}>Add</button>
        <button onClick={() => dispatch(subtractNumber(input))}>Subtract</button>
        <button onClick={() => dispatch(multiplyNumber(input))}>Multiply</button>
        <button onClick={() => dispatch(divideNumber(input))}>Divide</button>
        <button onClick={() => dispatch(clearList())}>Clear</button>
      </div>

      <h2>History:</h2>
      <ul>
        {list.map((num, idx) => (
          <li key={idx}>{num}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
