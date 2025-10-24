import { useState, useEffect } from "react";
import { IoNavigate } from "react-icons/io5";
import Clock from "react-clock";
import "react-clock/dist/Clock.css";

const Card = ({ data }) => {
  const [value, setValue] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  if (JSON.stringify(data) !== "{}") {
    return (
      <div className="d-flex flex-column align-items-center gap-2">
        <p className="my-2">
          <Clock value={value} />
        </p>
        <h2>
          {data.name},{data.sys.country}
        </h2>
        <h6>
          Feels like {data.main.temp}°C. {data.weather[0].description}{" "}
          {data.weather[0].main}
        </h6>
        <h1>
          <img
            src={`https://openweathermap.org//img/w/${data.weather[0].icon}.png`}
          />
          {data.main.temp}°C
        </h1>
        <div className="d-flex gap-4">
          <p>{data.weather[0].main}</p>
          <p>
            <IoNavigate />
            2.1m/s SSW
          </p>
        </div>
        <div className="d-flex gap-4">
          <p>Visibility:{data.visibility}</p>
          <p>Humidity:{data.main.humidity}%</p>
          <p>UV:1</p>
        </div>
      </div>
    );
  } else {
    return <p className="text-center">Loading...</p>;
  }
};

export default Card;
