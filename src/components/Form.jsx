import { useState } from "react";
const Form = ({ fetchWeather }) => {
  const [key, setKey] = useState("");
  const keyHandling = (key) => {
    fetchWeather(key);
    setKey("");
  };
  return (
    <div className="w-100 d-flex justify-content-center mt-3">
      <input
        type="text"
        value={key}
        onChange={(e) => {
          setKey(e.target.value);
        }}
        className="form-control ms-5"
        placeholder="Enter City..."
      />
      <button
        type="button"
        onClick={() => {
          keyHandling(key);
        }}
        value="Search"
        className="btn btn-dark me-3 ms-2"
      >
        Search
      </button>
    </div>
  );
};

export default Form;
