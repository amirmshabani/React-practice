// this is for inputs -> radio and checkbox
// you can see the result in console of your browser
const App = () => {
  let items = [];
  let radios = "";

  // Checkbox
  const chengecheckbox = (e) => {
    let item = items.find((elem) => elem === e.target.value);

    if (item) {
      items = items.filter((elem) => elem !== e.target.value);
    } else {
      items.push(e.target.value);
    }

    console.log("Checkbox:", items);
  };

  // Radio
  const chengeradio = (e) => {
    radios = e.target.value;

    console.log(radios);
  };

  return (
    <div className="col-6 offset-3 text-white bg-dark pt-3 mt-2">
      {/* in here we have className that instead of class in CSS and after that col-6 and offset-3 ... is for Bootstrap */}
      <form action="" method="post">
        <div className="d-block mb-3">
          {/* Checkbox */}
          <label htmlFor="tv">tv</label>
          <input
            id="tv"
            type="checkbox"
            value="tv"
            className="mx-2"
            onChange={chengecheckbox}
          />

          <label htmlFor="web">web</label>
          <input
            id="web"
            type="checkbox"
            value="web"
            className="mx-2"
            onChange={chengecheckbox}
          />

          <label htmlFor="iran">iran</label>
          <input
            id="iran"
            type="checkbox"
            value="iran"
            className="mx-2"
            onChange={chengecheckbox}
          />

          {/* Radio */}
          <div>
            <label htmlFor="radio-web">web</label>
            <input
              id="radio-web"
              type="radio"
              value="web"
              name="country"
              className="mx-2"
              onChange={chengeradio}
            />

            <label htmlFor="radio-iran">iran</label>
            <input
              id="radio-iran"
              type="radio"
              value="iran"
              name="country"
              className="mx-2"
              onChange={chengeradio}
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default App;
