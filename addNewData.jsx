// add new value to last data >> update
import { useState } from "react";

const App = () => {
  const [name, setName] = useState(["ali", "amir", "reza"]);
  const [item, setItem] = useState("");
  const change = () => {
    setName([...name, item]);
  };
  return (
    <div className="col-6 offset-3 text-white bg-dark p-5 pt-3 mt-2">
      <label htmlFor="name">name:</label>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="fullname..."
        onChange={(e) => setItem(e.target.value)}
      />
      <button
        className="btn btn-secondary btn-sm"
        onClick={change}
        disabled={item === "" ? "disabled" : null}
      >
        add
      </button>
      <ul>
        {name.map((elem, index) => {
          return <li key={index}>{elem}</li>;
        })}
      </ul>
    </div>
  );
};

export default App;
