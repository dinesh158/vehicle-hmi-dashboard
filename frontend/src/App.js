import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function App() {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = () => {
      axios
        .get("http://localhost:5000/data")
        .then((res) => {
          if (res.data.length > 0) {
            setData(res.data[0]);
          }
        })
        .catch((err) => console.log(err));
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);
  }, []);

  const { speed, fuel, temperature } = data;

  return (
    <div className="container">
      <h1>🚗 Vehicle Dashboard</h1>

      {/* SPEED (CIRCULAR METER) */}
      <div className={`card ${speed > 80 ? "warningCard" : "normalCard"}`}>
        <h2>Speed</h2>
        <div className="meter">
          <CircularProgressbar
            value={speed || 0}
            maxValue={120}
            text={`${speed || 0} km/h`}
            styles={buildStyles({
              textColor: "#fff",
              pathColor: speed > 80 ? "orange" : "green",
              trailColor: "#333",
            })}
          />
        </div>
      </div>

      {/* FUEL */}
      <div className={`card ${fuel < 20 ? "dangerCard" : "normalCard"}`}>
        <h2>Fuel</h2>
        <p>{fuel || 0} %</p>
      </div>

      {/* TEMPERATURE */}
      <div className={`card ${temperature > 100 ? "dangerCard" : "normalCard"}`}>
        <h2>Temperature</h2>
        <p>{temperature || 0} °C</p>
      </div>

      {/* ALERTS */}
      <div className="alerts">
        {fuel < 20 && <p className="warning">⚠️ Low Fuel Level</p>}
        {temperature > 100 && <p className="danger">🔥 Engine Overheating</p>}
        {speed > 80 && <p className="warning">⚠️ High Speed</p>}
      </div>
    </div>
  );
}

export default App;