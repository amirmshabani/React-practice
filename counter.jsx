// this code about counter and use liberary "useState"

import { useState } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);

  const inc = () => {
    setCounter((prev) => prev + 1);
  };

  const dec = () => {
    setCounter((prev) => prev - 1);
  };

  const reset = () => {
    setCounter(() => 0);
  };

  console.log(counter);

  return (
    <div className="col-6 offset-3 text-white bg-dark pt-3 mt-2">
      <h1>Counter: {counter}</h1>

      <button onClick={inc} className="btn btn-success mx-2 btn-sm">
        +
      </button>

      <button onClick={dec} className="btn btn-info mx-2 btn-sm">
        -
      </button>
      <button onClick={reset} className="btn btn-danger mx-2 btn-sm">
        reset
      </button>
    </div>
  );
};

export default App;
