import './App.css';
import { useState } from 'react';

function App() {
  const [display, setDisplay] = useState("");

  function appendToDisplay(value) {
    setDisplay(display + value);
  }

  function clearDisplay() {
    setDisplay("");
  }

  function calculate() {
    try {
      setDisplay(eval(display).toString());
    } catch (error) {
      setDisplay("Error!!");
    }
  }

  function backspace() {
    setDisplay(display.slice(0, -1));
  }

  function squareroot(){
    try {
    setDisplay(Math.sqrt(eval(display)).toString());
  } catch (error) {
    setDisplay("Error!!");
  }
  }
  return (
    <div className="App">
      <div className="display">
      <input id="display" value={display} readOnly />
      </div>

      <div className="buttons">
        <button onClick={() => appendToDisplay('3.14')}>&pi;</button>
        <button onClick={clearDisplay}>C</button>
        <button onClick={backspace}>&#9003;</button>
        <button onClick={() => appendToDisplay('/')} className="op">/</button>

        <button onClick={() => appendToDisplay(7)}>7</button>
        <button onClick={() => appendToDisplay(8)}>8</button>
        <button onClick={() => appendToDisplay(9)}>9</button>
        <button onClick={() => appendToDisplay('+')} className="op">+</button>

        <button onClick={() => appendToDisplay(4)}>4</button>
        <button onClick={() => appendToDisplay(5)}>5</button>
        <button onClick={() => appendToDisplay(6)}>6</button>
        <button onClick={() => appendToDisplay('-')} className="op">-</button>

        <button onClick={() => appendToDisplay(1)}>1</button>
        <button onClick={() => appendToDisplay(2)}>2</button>
        <button onClick={() => appendToDisplay(3)}>3</button>
        <button onClick={() => appendToDisplay('*')} className="op">&times;</button>

        <button onClick={squareroot} className="op">&radic;</button>
        <button onClick={() => appendToDisplay(0)}>0</button>
        <button onClick={() => appendToDisplay('.')}>.</button>
        <button onClick={calculate} className="op">=</button>
      </div>
    </div>
  );
}

export default App;
