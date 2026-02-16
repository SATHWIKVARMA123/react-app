import React from "react";
import useTemperature from "./useTemperature";
import TemperatureInput from "./TemperatureInput";

const App = () => {
  const { celsius, fahrenheit, setCelsius, setFahrenheit } = useTemperature();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Temperature Converter</h2>

      <TemperatureInput
        label="Celsius"
        value={celsius}
        onChange={setCelsius}
      />

      <TemperatureInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={setFahrenheit}
      />
    </div>
  );
};

export default App;
