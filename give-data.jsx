// this code about counter and use liberary "useState"
// this code about: useState and change value in the DOM
import { useState } from "react";

const App = () => {
  const [user, setUser] = useState({
    fullname: "",
    email: "",
    age: "",
  });

  return (
    <div className="col-6 offset-3 text-white bg-dark p-5 pt-3 mt-2">
      <label htmlFor="fullname">fullname:</label>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="fullname..."
        onChange={(e) => setUser({ ...user, fullname: e.target.value })}
        // "...user" is for read all the information and help to not clear the data when you add new data
      />
      <label htmlFor="email">email:</label>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="email..."
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />
      <label htmlFor="age">age:</label>
      <input
        type="text"
        className="form-control"
        placeholder="age..."
        onChange={(e) => setUser({ ...user, age: e.target.value })}
      />
      <h5>fullname : {user.fullname}</h5>
      <h5>email : {user.email}</h5>
      <h5>age : {user.age}</h5>
    </div>
  );
};

export default App;
