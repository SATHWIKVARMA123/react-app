import React from "react";

const TemperatureInput = ({ label, value, onChange }) => {
  return (
    <div style={{ margin: "10px" }}>
      <label>{label}: </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default TemperatureInput;
