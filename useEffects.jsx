// this code about the useEffect and when you use this liberary you can control on re render and state
import { useState, useEffect } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState("");
  useEffect(() => {
    console.log("hello");
  }, [counter]); //[counter] -> this means sensitive to counter evry time change the counter all the components is rerender at first

  return (
    <div className="col-6 offset-3 text-white bg-dark p-5 mt-4">
      <h1>Counter: {counter}</h1>

      <button
        onClick={() => setCounter(counter + 1)}
        className="btn btn-success mx-2 btn-sm"
      >
        +
      </button>

      <button
        disabled={counter <= 0 ? "disabled" : null}
        // its conditions about button and when the counter is 0 the button is locked and doesnt work
        onClick={() => setCounter(counter - 1)}
        className="btn btn-info mx-2 btn-sm"
      >
        -
      </button>
      <button
        onClick={() => setCounter(0)}
        className="btn btn-danger mx-2 btn-sm"
      >
        reset
      </button>
      <input
        type="text"
        placeholder="fullName..."
        className="form-control mt-2"
        onChange={(e) => setName(e.target.value)}
      />
      <h1>{name}</h1>
    </div>
  );
};

export default App;
