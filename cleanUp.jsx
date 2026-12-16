import { useState, useEffect } from "react";

const App = () => {
  const [resize, setResize] = useState(window.innerWidth); // this is for width of page
  const changesize = () => {
    setResize(window.innerWidth);
  };
  useEffect(() => {
    console.log("claen up");
    window.addEventListener("resize", changesize);
  }, []); // [] -> this for clean up if you delete this and go to site and in console you see evrytime you resize the page all component re render at first and this is not good

  return (
    <div className="col-6 offset-3 text-white bg-dark p-5 mt-4">
      <h1>{resize}</h1>
    </div>
  );
};

export default App;
