// this code about password type and Icons of React
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const App = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="row m-0 bg-dark justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <div className="col-4 p-1 text-white">
        <h4 className="mb-3">Login</h4>

        <div className="input-group w-75">
          <input
            // Show or hide the password
            type={showPassword ? "text" : "password"}
            placeholder="Password..."
            className="form-control"
          />

          <button
            type="button"
            className="btn btn-light"
            onClick={() => setShowPassword(!showPassword)}
          >
            {/* Switch the eye icon based on password visibility */}
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
