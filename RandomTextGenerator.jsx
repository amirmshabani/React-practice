import { useState } from "react";
// this is for another file you can create by yourself this very simple data
import data from "./data";

const App = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState([]);

  const showdata = () => {
    let countText = Number(count);

    // Check if the input is zero
    if (countText === 0) {
      setText([]);

      // Get the requested number of items
    } else if (countText > 0) {
      setText(data.slice(0, countText));
    }
  };

  return (
    <div
      className="row m-0 bg-dark justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <div className="col-6 offset-3 p-5">
        <input
          type="number"
          style={{ height: "30px", width: "300px" }}
          value={count}
          // Update count when input changes
          onChange={(e) => setCount(e.target.value)}
        />

        <button
          className="btn btn-success btn-sm text-capitalize mx-2"
          // Call showdata when clicked
          onClick={showdata}
        >
          add
        </button>

        <div className="text-white mt-2 mb-3">
          {text.map((elem, index) => {
            return (
              <p key={index} className="mb-2">
                {elem}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
