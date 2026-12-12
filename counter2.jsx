// this code about counter and use liberary "useState"

import { useState } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);

  console.log(counter);

  return (
    <div className="col-6 offset-3 text-white bg-dark pt-3 mt-2">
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
    </div>
  );
};

export default App;
